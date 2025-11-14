function ContactHero() {
  return (
    <section className="h-[70vh] bg-[url('/cheese-burger.jpg')] bg-cover bg-center text-center">
      <div className="bg-background/40 backdrop-blur-lg flex flex-col items-center justify-center gap-6 h-full px-4">
        <h1 className="text-5xl font-semibold leading-none text-accent">
          Contact Us
        </h1>
        <p className="text-xl text-balance text-secondary leading-relaxed">
          We'd love to hear from you. Call, message or visit our shop.
        </p>
      </div>
    </section>
  );
}

export default ContactHero;
