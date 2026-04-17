import { SectionContainer } from "@/components/ui/SectionContainer";

export function HeroSection() {
  return (
    <SectionContainer id="hero" className="bg-background">
      <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="brand-heading text-xl text-primary md:text-2xl">
            Экстрим-парк «Айда»
          </p>
          <h1 className="brand-heading mt-4 text-5xl leading-none text-text-main md:text-7xl">
            Твой путь от первых трюков до мирового уровня
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-text-secondary md:text-xl">
            Айда — это не просто бетонный спот. Это место, где драйв
            экстремального спорта встречается с технологиями, а каждое катание
            становится шагом к новым вершинам.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#about"
              className="primary-button rounded-md px-7 py-3 text-center font-bold uppercase tracking-wide"
            >
              Узнать о парке
            </a>
            <a
              href="#benefits"
              className="secondary-button rounded-md px-7 py-3 text-center font-bold uppercase tracking-wide"
            >
              Почему Айда
            </a>
          </div>
        </div>
        <aside className="rounded-lg border border-border bg-surface p-6 shadow-soft md:p-8">
          <p className="brand-heading text-2xl text-primary">Фокус дисциплин</p>
          <ul className="mt-4 space-y-3 text-base text-text-main">
            <li>Скейтбординг</li>
            <li>BMX</li>
            <li>Ролики</li>
            <li>Самокаты</li>
          </ul>
          <p className="mt-6 rounded-md bg-background-alt p-4 text-sm text-metal">
            Первые в России соревнования со скейт-судьями на базе ИИ.
          </p>
        </aside>
      </div>
    </SectionContainer>
  );
}
