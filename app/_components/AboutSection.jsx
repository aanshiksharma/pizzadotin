import Image from "next/image";

function AboutSection() {
  return (
    <section className="min-h-screen text-secondary flex items-center justify-center flex-wrap gap-24 p-6 max-sm:pt-24 bg-yellow-800">
      <div className="h-full">
        <article className="flex flex-col justify-center gap-8 h-full max-w-xl leading-relaxed">
          <h2 className="text-5xl text-primary font-bold leading-none">
            About PizzaDotIn
          </h2>

          <h6 className="text-2xl font-semibold leading-tight">
            Started as a local food stall in Noida, now serving 100+ happy
            customers daily. Freshly made, locally loved!
          </h6>

          <p>
            PizzaDotIn started with a simple idea — great taste doesn’t need to
            come with a big price tag. We’re a small local kitchen that puts
            freshness first, serving pizzas, burgers, and sandwiches that
            actually feel homemade. Every item is prepared as you order, with no
            shortcuts, no gimmicks, and ingredients chosen for flavor, not
            flash.
          </p>

          <p>
            What keeps our customers coming back isn’t just the food; it’s the
            comfort of knowing you’ll always get a quick, satisfying meal that
            feels familiar. Whether you’re here for a bite between classes or a
            late-night craving, PizzaDotIn is your neighborhood stop for honest,
            good food.
          </p>
        </article>
      </div>

      <div className="h-full basis-xs sm:basis-lg">
        <Image
          src={"/about-section-image.png"}
          width={520}
          height={706}
          alt="shop-photos"
          className="h-full object-contain drop-shadow-lg drop-shadow-background/50 hover:drop-shadow-2xl transition ease-out duration-300"
        />
      </div>
    </section>
  );
}

export default AboutSection;
