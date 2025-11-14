import Card from "@/components/MenuCard";
import items from "@/data/items.json";

function FeaturedMenuSection() {
  return (
    <section className="min-h-screen bg-linear-to-b from-yellow-800 via-yellow-950 to-background py-30 px-6">
      <h2 className="text-5xl text-primary font-bold text-center mb-20">
        Featured Items
      </h2>

      <div className="flex justify-center gap-6 flex-wrap max-w-5xl mx-auto">
        {items
          .filter((item) => item.featured)
          .map(({ id, item, variants, image }) => (
            <Card
              key={id}
              itemName={item}
              variants={variants}
              imageUrl={image}
            />
          ))}
      </div>
    </section>
  );
}

export default FeaturedMenuSection;
