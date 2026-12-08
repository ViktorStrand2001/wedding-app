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
      <div
        id="countdown"
        className="wedding-section countdown-section flex min-h-screen items-center justify-center px-6 py-24 text-center"
      >
        <p className="section-title">Idag är vår bröllopsdag!</p>
      </div>
    );
  }

  return (
    <div
      id="countdown"
      className="wedding-section countdown-section flex min-h-screen w-full flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="countdown-content">
        <p className="section-eyebrow">7 augusti 2027</p>
        <h1 className="section-title mt-3">Nedräkning</h1>
        
        <div className="countdown-units mt-9">
          <TimeUnit value={timeLeft.days} label="dagar" />
          <TimeUnit value={timeLeft.hours} label="timmar" />
          <TimeUnit value={timeLeft.minutes} label="minuter" />
          <TimeUnit value={timeLeft.seconds} label="sekunder" />
        </div>
      </div>
    </div>
  );
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="countdown-unit">
      <p className="font-['Cormorant_Garamond'] text-3xl font-medium sm:text-4xl">
        {String(value).padStart(2, "0")}
      </p>
      <p className="mt-1 font-['Cormorant_Garamond'] text-base text-[#806b60] sm:text-lg">
        {label}
      </p>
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
