
import { google } from "googleapis";
import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";
import { authOptions } from "@/lib/authOptions";

export async function POST(req: Request) {
    const session: any = await getServerSession(authOptions);

    if (!session || !session.accessToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, date, time } = await req.json();

    if (!title || !date || !time) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const startDateTime = new Date(`${date}T${time}:00`);
    const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000); // 1시간 기본

    try {
        const calendar = google.calendar({
            version: "v3",
            headers: {
                Authorization: `Bearer ${session.accessToken}`,
            },
        });

        const response = await calendar.events.insert({
            calendarId: "primary",
            requestBody: {
                summary: title,
                start: {
                    dateTime: startDateTime.toISOString(),
                },
                end: {
                    dateTime: endDateTime.toISOString(),
                },
            },
        });

        return NextResponse.json(response.data);
    } catch (error: any) {
        console.error("Calendar API Error:", error);
        return NextResponse.json(
            { error: error.message || "Failed to create event" },
            { status: 500 }
        );
    }
}
