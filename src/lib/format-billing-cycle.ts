import { CheckoutEventsTimePeriod } from "@paddle/paddle-js";

export function formatBillingCycle(billingCycle: CheckoutEventsTimePeriod | null | undefined): string {
  if (!billingCycle) {
    return "";
  }

  const { frequency, interval } = billingCycle;
  const unitMap: Record<string, string> = {
    day: "день",
    week: "неделя",
    month: "месяц",
    year: "год",
  };
  const localized = unitMap[interval] ?? interval;
  return frequency === 1 ? localized : `${frequency} ${localized}`;
}
