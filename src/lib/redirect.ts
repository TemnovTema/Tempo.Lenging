"use client";

import { useEffect } from "react";
import { toast } from "sonner";

const redirectUrl = process.env.NEXT_PUBLIC_APP_REDIRECT_URL;

export function getMobileRedirectUrl(transactionId: string): string {
  if (!redirectUrl) {
    throw new Error("Не задан URL для редиректа");
  }

  return `${redirectUrl}?transactionId=${transactionId}`;
}

export function useRedirectWarning() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isLocalhost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
    const redirectUrl = process.env.NEXT_PUBLIC_APP_REDIRECT_URL;

    if (!isLocalhost && !redirectUrl) {
      setTimeout(() => {
        toast.warning(
          "Переменная NEXT_PUBLIC_APP_REDIRECT_URL не задана. Добавьте ее в переменные окружения для корректного возврата в приложение.",
          { duration: 10000 },
        );
      }, 1000);
    }
  }, []);
}
