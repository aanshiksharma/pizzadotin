function MenuHero() {
  return (
    <section className="h-[70vh] bg-[url('/cheese-burger.jpg')] bg-cover bg-center text-center">
      <div className="bg-background/40 backdrop-blur-lg flex flex-col items-center justify-center gap-6 h-full px-4">
        <h1 className="text-5xl font-semibold leading-none text-accent">
          Our Menu
        </h1>
        <p className="text-xl text-balance text-secondary leading-relaxed max-w-[60ch]">
          From cheesy pizzas to crunchy sandwiches, everything made fresh when
          you order.
        </p>
      </div>
    </section>
  );
}

export default MenuHero;
