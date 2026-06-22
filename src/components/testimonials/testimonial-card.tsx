import type { Testimonial } from "@/components/testimonials/testimonials";

type Props = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: Props) {
  return (
    <div className="bg-card flex h-auto w-xs flex-col gap-3 rounded-xl border border-white/70 p-7 shadow-md md:w-[24rem] md:p-8">
      <div className="mb-1 text-lg font-semibold">{testimonial.title}</div>
      <div className="text-muted-foreground text-sm text-wrap md:text-base md:font-medium">{testimonial.content}</div>
    </div>
  );
}
