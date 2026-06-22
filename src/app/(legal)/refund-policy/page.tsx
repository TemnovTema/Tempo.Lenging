import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика возвратов — Темпо",
  description: "Политика возвратов Темпо",
};

export default function RefundPolicy() {
  return <h1 className="mt-20 text-center text-4xl font-medium tracking-tight sm:text-5xl">Политика возвратов</h1>;
}
