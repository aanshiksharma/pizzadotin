import Button from "@/components/Button";

function HeroSection() {
  return (
    <section className="h-screen bg-[url('/hero-bg.png')] bg-cover bg-fixed">
      <div className="backdrop-blur-xs flex flex-col gap-6 items-center justify-center text-center h-full">
        <h1 className="text-accent font-bold text-6xl">PizzaDotIn</h1>

        <h6 className="text-3xl font-medium max-w-2xl">
          Fresh Sandwiches, Burgers and Pizzas at prices you won't believe
        </h6>

        <div className="flex items-center gap-4">
          <Button href="/menu" variant="secondary">
            View Menu
          </Button>
          <Button href="tel:+919700110085" variant="accent">
            Call now
          </Button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
