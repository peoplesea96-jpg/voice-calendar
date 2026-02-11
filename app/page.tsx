import LoginButton from "@/components/LoginButton";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-background text-text">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-heading text-sm lg:flex flex-col gap-10">
        <h1 className="text-5xl font-bold text-center text-primary pb-2">
          Voice Calendar
        </h1>
        <p className="text-xl text-center text-text/80 max-w-2xl font-body">
          당신의 목소리로 구글 캘린더 일정을 추가하세요.
        </p>
        <LoginButton />
      </div>
    </main>
  );
}
