import { useEffect, useState } from "react";

export default function CountDown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.total <= 0) {
    return (
      <p className="font-['Cormorant_Garamond'] text-2xl text-[#3f302b]">
        Idag är det vår bröllopsdag!
      </p>
    );
  }

  return (
    <div
      id="countdown"
      className="flex h-screen w-screen flex-col items-center justify-center gap-6 bg-[#f5efe8] px-6 text-center"
    >
      <h1 className="font-['Great_Vibes'] text-5xl text-[#3f302b]">
        Nedräkning
      </h1>
      <p className="font-['Cormorant_Garamond'] text-2xl text-[#3f302b]">
        Nedräkning till vår bröllopsdag:
      </p>
      <div className="flex flex-wrap justify-center text-center text-[#3f302b]">
        <TimeUnit value={timeLeft.days} label="dagar" />
        <TimeUnit value={timeLeft.hours} label="timmar" />
        <TimeUnit value={timeLeft.minutes} label="minuter" />
        <TimeUnit value={timeLeft.seconds} label="sekunder" />
      </div>
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="min-w-20">
      <p className="font-['Cormorant_Garamond'] text-4xl font-semibold">
        {String(value).padStart(2, "0")}
      </p>
      <p className="font-['Cormorant_Garamond'] text-lg">{label}</p>
    </div>
  );
}

function getTimeLeft() {
  const targetDate = new Date(2027, 7, 7).getTime();
  const total = Math.max(0, targetDate - Date.now());

  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}
