import Button from "./Button";
import Image from "next/image";

function MenuCard({ imageUrl, itemName, variants }) {
  return (
    <div className="bg-linear-to-t from-accent/30 to-accent/10 rounded-2xl overflow-hidden group shadow hover:shadow-2xl transition ease-out duration-300 flex flex-col ring ring-primary/20 max-w-[300px]">
      <div className="overflow-hidden">
        <Image
          src={imageUrl}
          width={300}
          height={40}
          alt={`${itemName} image`}
          className="aspect-video object-cover group-hover:scale-110 transition ease-out duration-300"
        />
      </div>

      <article className="p-4 flex flex-col gap-4 justify-between flex-1">
        <div className="flex flex-col gap-2">
          <h4 className="text-xl text-primary font-medium">{itemName}</h4>

          <ul className="px-1 text-sm">
            {variants?.map((variant, index) => (
              <li key={index} className="flex items-center justify-between">
                <span className="capitalize">{variant.size}</span>
                <span>{variant.cost}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-2">
          <Button variant="primary" href="tel:+919700110085" className="flex-1">
            Call now
          </Button>

          <Button variant="secondary" href="/menu" className="flex-1">
            See full menu
          </Button>
        </div>
      </article>
    </div>
  );
}

export default MenuCard;
