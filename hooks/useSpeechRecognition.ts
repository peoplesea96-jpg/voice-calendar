
import { useState, useEffect, useCallback } from "react";

// Web Speech API 타입 정의 확장
interface IWindow extends Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
}

export function useSpeechRecognition() {
    const [text, setText] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState<any>(null);

    useEffect(() => {
        const { webkitSpeechRecognition, SpeechRecognition } = window as unknown as IWindow;
        const SpeechRecognitionAPI = SpeechRecognition || webkitSpeechRecognition;

        if (!SpeechRecognitionAPI) {
            console.error("Browser does not support Speech Recognition.");
            return;
        }

        const recognitionInstance = new SpeechRecognitionAPI();
        recognitionInstance.continuous = false; // 한 문장 끝나면 종료
        recognitionInstance.lang = "ko-KR";
        recognitionInstance.interimResults = true; // 중간 결과 반환

        recognitionInstance.onresult = (event: any) => {
            let finalTranscript = "";
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                } else {
                    // 중간 결과 처리 (옵션)
                    // setText(event.results[i][0].transcript);
                }
            }
            if (finalTranscript) {
                setText(finalTranscript);
            }
        };

        recognitionInstance.onend = () => {
            setIsListening(false);
        };

        recognitionInstance.onerror = (event: any) => {
            console.error("Speech recognition error", event.error);
            setIsListening(false);
        };

        setRecognition(recognitionInstance);
    }, []);

    const startListening = useCallback(() => {
        if (recognition) {
            try {
                recognition.start();
                setIsListening(true);
                setText(""); // 초기화
            } catch (error) {
                // 이미 실행 중일 때 start 호출 시 에러 발생 가능
                console.error(error);
            }
        }
    }, [recognition]);

    const stopListening = useCallback(() => {
        if (recognition) {
            recognition.stop();
            setIsListening(false);
        }
    }, [recognition]);

    return { text, isListening, startListening, stopListening };
}
