import { SectionContainer } from "@/components/ui/SectionContainer";

const benefits = [
  {
    title: "Технологичное судейство",
    text: "ИИ оценивает чистоту приземления и сложность транзита математически точно."
  },
  {
    title: "Разнообразный рельеф",
    text: "Флоу-линии памп-трека, стрит-плаза и боулы, где можно тренироваться без повторов."
  },
  {
    title: "Живое комьюнити",
    text: "VK и Telegram сообщества, где обсуждают трюки, музыку, моду и городские события."
  }
];

export function BenefitsSection() {
  return (
    <SectionContainer id="benefits" className="bg-background">
      <div className="text-center">
        <p className="brand-heading text-2xl text-primary">Преимущества</p>
        <h2 className="brand-heading mt-3 text-4xl text-text-main md:text-5xl">
          Будущее спорта уже здесь
        </h2>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {benefits.map((item) => (
          <article
            key={item.title}
            className="rounded-md border border-border bg-surface p-6 shadow-soft transition duration-300 ease-smooth hover:-translate-y-1 hover:shadow-elevated"
          >
            <h3 className="brand-heading text-2xl text-metal">{item.title}</h3>
            <p className="mt-3 text-base text-text-secondary">{item.text}</p>
          </article>
        ))}
      </div>
    </SectionContainer>
  );
}
