import { useEffect, useRef, useState } from "react";

export const useSessionTimerHook = (startTime) => {
  const startRef = useRef(startTime);
  const intervalRef = useRef(null);
  const [duration, setDuration] = useState("00:00");

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const diff = Date.now() - startRef.current;

      const minutes = Math.floor(diff / 60000)
        .toString()
        .padStart(2, "0");

      const seconds = Math.floor((diff % 60000) / 1000)
        .toString()
        .padStart(2, "0");

      setDuration(`${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  return duration;
};
