"use client";

import { useEffect, useState } from "react";

export function NewcastleTime() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString("en-AU", {
        timeZone: "Australia/Sydney",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      });
      setTime(formatted.toLowerCase());
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  return <>{time} in Newcastle</>;
}
