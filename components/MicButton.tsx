"use client";

import { Mic, MicOff } from "lucide-react";

interface MicButtonProps {
    isListening: boolean;
    onClick: () => void;
}

export default function MicButton({ isListening, onClick }: MicButtonProps) {
    return (
        <div className="relative flex items-center justify-center">
            {/* Wave Animation Circles */}
            {isListening && (
                <>
                    <div className="absolute w-full h-full bg-red-400 rounded-full opacity-75 animate-ping"></div>
                    <div className="absolute w-[150%] h-[150%] bg-red-300 rounded-full opacity-50 animate-pulse"></div>
                </>
            )}

            <button
                onClick={onClick}
                className={`relative z-10 flex items-center justify-center w-24 h-24 transition-all duration-300 rounded-full shadow-2xl focus:outline-none focus:ring-4 ${isListening
                    ? "bg-red-500 hover:bg-red-600 focus:ring-red-300"
                    : "bg-primary hover:bg-secondary focus:ring-accent"
                    }`}
            >
                {isListening ? (
                    <MicOff className="w-10 h-10 text-white" />
                ) : (
                    <Mic className="w-10 h-10 text-white" />
                )}
            </button>

            {isListening && <p className="absolute mt-32 text-red-500 font-semibold animate-bounce">듣고 있어요...</p>}
        </div>
    );
}
