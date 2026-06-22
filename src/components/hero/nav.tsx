import { MobileNav } from "@/components/hero/mobile-nav";
import { DesktopNav } from "@/components/hero/desktop-nav";

const navItems = [
  {
    label: "Возможности",
    href: "/#features",
  },
  {
    label: "Как работает",
    href: "/#how-it-works",
  },
  {
    label: "Практики",
    href: "/#practices",
  },
  {
    label: "Прототип",
    href: "/#prototype",
  },
];

export function Nav() {
  return (
    <>
      <MobileNav className="flex md:hidden" items={navItems} />
      <DesktopNav className="hidden md:flex" items={navItems} />
    </>
  );
}
