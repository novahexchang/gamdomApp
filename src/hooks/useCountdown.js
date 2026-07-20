import { useState, useEffect, useRef } from "react";

/**
 * useCountdown
 *
 * @param {number}   duration  - total seconds to count down from
 * @param {boolean}  active    - when it flips true the countdown (re)starts from `duration`
 * @param {function} onFinish  - callback fired once when secondsLeft reaches 0
 * @returns {{ secondsLeft: number, reset: () => void }}
 */
const useCountdown = (duration, active, onFinish) => {
  const [secondsLeft, setSecondsLeft] = useState(duration);
  // Stable ref so changing onFinish never restarts the timer
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  // Every time `active` flips to true, reset the counter to `duration`
  const prevActiveRef = useRef(false);
  useEffect(() => {
    if (active && !prevActiveRef.current) {
      // Rising edge: modal just opened → restart from full duration
      setSecondsLeft(duration);
    }
    prevActiveRef.current = active;
  }, [active, duration]);

  // Tick down every second while active
  useEffect(() => {
    if (!active) return;

    if (secondsLeft <= 0) {
      onFinishRef.current?.();
      return;
    }

    const timer = setTimeout(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [active, secondsLeft]);

  const reset = () => setSecondsLeft(duration);

  return { secondsLeft, reset };
};

export default useCountdown;
