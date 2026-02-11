
interface Schedule {
    title: string;
    date: string;
    time: string;
}

export function extractSchedule(text: string): Schedule {
    const now = new Date();
    let targetDate = new Date(now);
    let title = text;

    // 날짜 추출
    if (text.includes("오늘")) {
        // 오늘
    } else if (text.includes("내일")) {
        targetDate.setDate(now.getDate() + 1);
    } else if (text.includes("모레")) {
        targetDate.setDate(now.getDate() + 2);
    }

    // "다음주 월요일" 같은 패턴은 추가 로직 필요 (간소화를 위해 생략 혹은 추후 고도화)

    // 시간 추출 (예: "오후 2시", "14시", "오전 9시 30분")
    let hours = 0;
    let minutes = 0;
    let timeString = "09:00"; // 기본값

    const timeRegex = /(오전|오후)?\s*(\d{1,2})시\s*(\d{1,2})?분?/;
    const match = text.match(timeRegex);

    if (match) {
        const period = match[1];
        let h = parseInt(match[2]);
        const m = match[3] ? parseInt(match[3]) : 0;

        if (period === "오후" && h < 12) h += 12;
        if (period === "오전" && h === 12) h = 0;

        hours = h;
        minutes = m;

        // ISO 포맷 시간 문자열 (HH:mm)
        timeString = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;

        // 제목에서 시간 부분 제거 (선택 사항)
        // title = title.replace(match[0], "").trim(); 
    }

    // 날짜 문자열 (YYYY-MM-DD)
    const dateString = targetDate.toISOString().split("T")[0];

    // 제목 정제 (키워드 제거 등은 복잡하므로 단순화)
    // "내일 오후 2시에 미팅" -> "미팅" (조사 제거 로직 등 필요하지만 여기선 간단히)
    title = title
        .replace("내일", "")
        .replace("오늘", "")
        .replace("모레", "")
        .replace(timeRegex, "")
        .replace(/에\s*$/, "") // 문장 끝 "에" 제거
        .replace(/^\s+|\s+$/g, ""); // 앞뒤 공백 제거

    if (!title) title = "새로운 일정";

    return {
        title,
        date: dateString,
        time: timeString,
    };
}
