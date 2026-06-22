import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Пользовательское соглашение — Темпо",
  description: "Пользовательское соглашение Темпо",
};

export default function TermsAndConditions() {
  return (
    <h1 className="mt-20 text-center text-4xl font-medium tracking-tight sm:text-5xl">Пользовательское соглашение</h1>
  );
}
