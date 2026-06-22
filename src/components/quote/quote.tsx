import React from "react";

export function Quote() {
  return (
    <figure className="mx-auto flex max-w-3xl flex-col items-center px-4 py-8 text-center md:py-10">
      <blockquote className="text-3xl leading-[1.1] font-medium tracking-tighter text-balance md:text-5xl md:text-wrap">
        <span>&quot;Пауза — не сбой продуктивности.</span>
        <span className="text-muted-foreground/60"> Это часть системы, которая помогает продолжать.&quot;</span>
      </blockquote>
      <figcaption className="mt-6">
        <span className="block font-semibold tracking-tight md:text-xl">Идея продукта Tempo</span>
      </figcaption>
    </figure>
  );
}
