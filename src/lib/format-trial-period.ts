import { CheckoutEventsTimePeriod } from "@paddle/paddle-js";

export function formatTrialPeriod(trialPeriod: CheckoutEventsTimePeriod) {
  const unitMap: Record<string, string> = {
    day: "день",
    week: "неделя",
    month: "месяц",
    year: "год",
  };
  const localized = unitMap[trialPeriod.interval] ?? trialPeriod.interval;
  return `${trialPeriod.frequency} ${localized}`;
}
