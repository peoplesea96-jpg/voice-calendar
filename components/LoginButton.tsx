"use client";

import { signIn } from "next-auth/react";
import { MoveRight } from "lucide-react";

export default function LoginButton() {
    return (
        <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="btn btn-primary shadow-lg shadow-blue-500/30 text-lg px-8 py-4 rounded-full"
        >
            구글로 시작하기
            <MoveRight className="w-5 h-5" />
        </button>
    );
}
