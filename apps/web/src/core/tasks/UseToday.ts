import { useEffect } from "react";
import { useAtom, useSetAtom } from "jotai";
import { klartDataAtom, todayAtom } from "./KlartAtoms";
import { carryOverToDay } from "./KlartData";
import { toLocalDate } from "./LocalDate";

const CHECK_INTERVAL_MS = 30_000;

/**
 * Keeps {@link todayAtom} in step with the clock, so My Day rolls over at midnight, and passes on the tasks marked
 * for the next day. Mount once.
 */
export function useTodayTicker(): void {
  const [today, setToday] = useAtom(todayAtom);
  const setData = useSetAtom(klartDataAtom);

  useEffect(() => {
    setData((current) => carryOverToDay(current, today, new Date()));
  }, [today, setData]);

  useEffect(() => {
    function check(): void {
      const current = toLocalDate(new Date());
      if (current !== today) {
        setToday(current);
      }
    }

    check();
    const timer = window.setInterval(check, CHECK_INTERVAL_MS);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [today, setToday]);
}
