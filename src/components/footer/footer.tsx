import { FooterBlur } from "@/components/footer/footer-blur";
import Link from "next/link";

const links = [
  {
    title: "Навигация",
    links: [
      {
        label: "Темпо",
        href: "/",
        title: "На главную",
      },
      {
        label: "Возможности",
        href: "/#features",
        title: "Раздел возможностей",
      },
      {
        label: "Практики",
        href: "/#practices",
        title: "Раздел практик",
      },
      {
        label: "Прототип",
        href: "/#prototype",
        title: "Переход к прототипу",
      },
      {
        label: "О проекте",
        href: "/terms-and-conditions",
        title: "О проекте Темпо",
      },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative -mt-25 overflow-hidden py-12 pt-37 md:py-25 md:pt-37">
      <FooterBlur />
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-6 tracking-tight">
        {links.map((link) => (
          <div key={link.title} className="mb-10 text-center">
            <h3 className="text-muted-foreground mb-8">{link.title}</h3>
            <ul className="flex flex-col items-center gap-5">
              {link.links.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    title={link.title}
                    target={link.href.startsWith("https://") ? "_blank" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="text-muted-foreground mx-auto mt-4 px-6 text-center text-sm">
        © {new Date().getFullYear()} Темпо. Все права защищены.
      </div>
    </footer>
  );
}
