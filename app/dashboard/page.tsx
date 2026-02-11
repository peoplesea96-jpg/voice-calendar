"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { extractSchedule } from "@/lib/extractSchedule";
import MicButton from "@/components/MicButton";
import EventForm from "@/components/EventForm";
import { toast } from "sonner";

interface Schedule {
    title: string;
    date: string;
    time: string;
}

export default function Dashboard() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const { text, isListening, startListening, stopListening } = useSpeechRecognition();

    const [scheduleData, setScheduleData] = useState<Schedule | null>(null);
    const [step, setStep] = useState<"idle" | "listening" | "review">("idle");

    // 로그인 체크
    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/");
        }
    }, [status, router]);

    // 음성 인식 상태 관리
    useEffect(() => {
        if (isListening) {
            setStep("listening");
        } else if (step === "listening" && !isListening) {
            // 인식이 끝났을 때 텍스트가 있으면 분석
            if (text) {
                const extracted = extractSchedule(text);
                setScheduleData(extracted);
                setStep("review");
            } else {
                setStep("idle");
            }
        }
    }, [isListening, text, step]);

    const handleMicClick = () => {
        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

    const handleReset = () => {
        setScheduleData(null);
        setStep("idle");
    };

    const handleSubmit = async (data: Schedule) => {
        try {
            const response = await fetch("/api/calendar", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                toast.success("일정이 성공적으로 등록되었습니다!", {
                    description: `${data.date} ${data.time} - ${data.title}`,
                });
                handleReset();
            } else {
                const errorData = await response.json();
                toast.error("일정 등록에 실패했습니다.", {
                    description: errorData.error || "잠시 후 다시 시도해주세요.",
                });
            }
        } catch (error) {
            console.error("Failed to submit schedule:", error);
            toast.error("알 수 없는 오류가 발생했습니다.");
        }
    };

    if (status === "loading") {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    if (!session) {
        return null;
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-background text-text">
            <div className="w-full max-w-md card relative overflow-hidden min-h-[600px] flex flex-col p-0">

                {/* 헤더 영역 */}
                <div className="bg-primary p-8 text-white rounded-b-[2rem] shadow-md z-10 transition-colors duration-300">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-2xl font-heading font-bold">
                            Voice Calendar
                        </h1>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold border-2 border-white/30 backdrop-blur-sm">
                            {session.user?.name?.charAt(0) || "U"}
                        </div>
                    </div>
                    <p className="text-blue-100/90 text-lg font-body">
                        {step === "idle" && "오늘 어떤 일정이 있나요?"}
                        {step === "listening" && "듣고 있어요..."}
                        {step === "review" && "일정을 확인해주세요."}
                    </p>
                </div>

                {/* 메인 컨텐츠 영역 */}
                <div className="flex-1 flex flex-col items-center justify-center p-6 relative bg-white">
                    {step === "review" ? (
                        <div className="w-full animate-fade-in-up">
                            <EventForm
                                initialData={scheduleData}
                                onReset={handleReset}
                                onSubmit={handleSubmit}
                            />
                        </div>
                    ) : (
                        <div className="flex flex-col items-center gap-8 w-full">
                            <div className="processed-text-area w-full min-h-[120px] flex items-center justify-center">
                                {text ? (
                                    <p className="text-xl text-primary font-medium text-center leading-relaxed animate-pulse">
                                        "{text}"
                                    </p>
                                ) : (
                                    <p className="text-text/40 text-center font-body">
                                        아래 마이크 버튼을 누르고<br />
                                        "내일 오후 2시에 미팅" 처럼 말해보세요.
                                    </p>
                                )}
                            </div>

                            <div className="mb-8">
                                <MicButton isListening={isListening} onClick={handleMicClick} />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
