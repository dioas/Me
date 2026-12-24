'use client';

import { useEffect, useState } from 'react';

const jakartaTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date());

export default function LocalTime() {
  const [time, setTime] = useState<string>();

  useEffect(() => {
    const tick = () => setTime(jakartaTime());
    tick();
    const timer = setInterval(tick, 15_000);
    return () => clearInterval(timer);
  }, []);

  return <time className="tabular-nums">{time ?? '--:--'}</time>;
}
