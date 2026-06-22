import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика конфиденциальности — Темпо",
  description: "Политика конфиденциальности Темпо",
};

export default function PrivacyPolicy() {
  return (
    <h1 className="mt-20 text-center text-4xl font-medium tracking-tight sm:text-5xl">
      Политика конфиденциальности
    </h1>
  );
}
