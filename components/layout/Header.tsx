import Image from "next/image";

const links = [
  { label: "О парке", href: "#about" },
  { label: "Преимущества", href: "#benefits" },
  { label: "Контакты", href: "#footer" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-sky/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="inline-flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Логотип экстрим-парка Айда"
            width={120}
            height={70}
            className="h-10 w-auto rounded-md bg-surface p-1 md:h-12"
            priority
          />
          <span className="brand-heading hidden text-2xl text-text-on-primary md:block">
            Айда
          </span>
        </a>

        <nav aria-label="Главная навигация" className="hidden gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-base text-text-on-primary hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#hero"
          className="secondary-button rounded-sm px-3 py-2 text-sm font-bold uppercase tracking-wide md:px-5 md:py-2.5 md:text-base"
        >
          Вкатиться
        </a>
      </div>
    </header>
  );
}
