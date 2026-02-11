"use client";

import { useState, useEffect } from "react";
import { Calendar, Clock, Type } from "lucide-react";

interface Schedule {
    title: string;
    date: string;
    time: string;
}

interface EventFormProps {
    initialData: Schedule | null;
    onReset: () => void;
    onSubmit: (data: Schedule) => void;
}

export default function EventForm({ initialData, onReset, onSubmit }: EventFormProps) {
    const [formData, setFormData] = useState<Schedule>({
        title: "",
        date: "",
        time: "",
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    if (!initialData) return null;

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md">
            <h2 className="text-xl font-bold mb-6 text-text border-b border-slate-100 pb-2 font-heading">일정 확인</h2>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-text/80 mb-1 flex items-center gap-1 font-heading">
                        <Type className="w-4 h-4" /> 제목
                    </label>
                    <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-text font-body"
                        required
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-text/80 mb-1 flex items-center gap-1 font-heading">
                            <Calendar className="w-4 h-4" /> 날짜
                        </label>
                        <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-text font-body"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text/80 mb-1 flex items-center gap-1 font-heading">
                            <Clock className="w-4 h-4" /> 시간
                        </label>
                        <input
                            type="time"
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all bg-background text-text font-body"
                            required
                        />
                    </div>
                </div>
            </div>

            <div className="flex gap-3 mt-8">
                <button
                    type="button"
                    onClick={onReset}
                    className="flex-1 px-4 py-3 text-text/70 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors font-medium font-body"
                >
                    다시 말하기
                </button>
                <button
                    type="submit"
                    className="flex-1 btn btn-primary shadow-lg shadow-blue-500/30 justify-center"
                >
                    일정 등록
                </button>
            </div>
        </form>
    );
}
