import { SectionContainer } from "@/components/ui/SectionContainer";

export function AboutSection() {
  return (
    <SectionContainer id="about" className="bg-background-alt">
      <div className="grid gap-8 lg:grid-cols-2">
        <article>
          <p className="brand-heading text-2xl text-primary">О нас</p>
          <h2 className="brand-heading mt-3 text-4xl text-text-main md:text-5xl">
            Прогрессивный профи с уличным характером
          </h2>
          <p className="mt-5 text-lg text-text-secondary">
            Мы говорим на языке райдеров, но открыты каждому, кто встал на
            колеса. В Айда ты чувствуешь адреналин, поддержку комьюнити и
            уверенность, что твой прогресс оценивается честно.
          </p>
        </article>

        <article className="rounded-lg border border-border bg-surface p-6 shadow-soft md:p-8">
          <h3 className="brand-heading text-2xl text-metal">Суть бренда</h3>
          <p className="mt-4 text-base text-text-secondary">
            Огромный профессиональный кластер площадью 7225 м² под открытым
            небом: от детских памп-треков до бетонных боулов для профи.
          </p>
          <p className="mt-4 text-base text-text-secondary">
            Айда меняет траекторию райдера: вчера двор, сегодня мировой уровень,
            завтра протоколы нейросети рядом с лучшими атлетами.
          </p>
        </article>
      </div>
    </SectionContainer>
  );
}
