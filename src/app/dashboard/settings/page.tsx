"use client";

import { useEffect, useState } from "react";

const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function BusinessSettingsPage() {
  const [hours, setHours] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/business/hours")
      .then((res) => res.json())
      .then(setHours);
  }, []);

  async function saveHour(day: number, start: string, end: string) {
    await fetch("/api/business/hours", {
      method: "POST",
      body: JSON.stringify({
        day_of_week: day,
        start_time: start,
        end_time: end,
      }),
    });
  }

  return (
    <div className="p-10">
      <h1 className="text-xl font-bold mb-4">Working Hours</h1>

      {days.map((day, i) => (
        <div key={i} className="flex items-center gap-4 mb-2">
          <span className="w-24">{day}</span>
          <input
            type="time"
            onBlur={(e) => saveHour(i, e.target.value, "18:00")}
          />
          <input
            type="time"
            onBlur={(e) => saveHour(i, "09:00", e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}
