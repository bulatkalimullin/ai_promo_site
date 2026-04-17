export function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-metal py-10 text-text-on-primary">
      <div className="container grid gap-6 md:grid-cols-2 md:items-end">
        <div>
          <p className="brand-heading text-3xl">Айда Экстрим-парк</p>
          <p className="mt-2 max-w-xl text-sm text-background-alt">
            Центр притяжения уличной культуры Нижнекамска. Катай, развивайся и
            выходи на уровень, где твои трюки оценивает ИИ.
          </p>
        </div>
        <div className="text-sm md:text-right">
          <p>Нижнекамск, профессиональный кластер 7225 м²</p>
          <p className="mt-1">VK и Telegram комьюнити для всех райдеров</p>
          <p className="mt-3 text-background-alt">
            © {new Date().getFullYear()} Айда. Свобода, прогресс, честная игра.
          </p>
        </div>
      </div>
    </footer>
  );
}
