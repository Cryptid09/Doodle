import { useEffect, useState } from 'react';
import { PROFILE } from '../data/content';

export function useClock() {
  const read = () =>
    new Intl.DateTimeFormat('en-US', {
      timeZone: PROFILE.timeZone,
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date());

  const [time, setTime] = useState(read);

  useEffect(() => {
    const id = window.setInterval(() => setTime(read()), 10_000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
