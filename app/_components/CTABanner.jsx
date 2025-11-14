import { FaPhone } from "react-icons/fa6";
import Button from "@/components/Button";

function CTABanner() {
  return (
    <section className="px-6 py-40 text-center flex flex-col items-center gap-15 bg-accent">
      <h6 className="text-5xl text-balance font-bold text-background">
        Call now and order your favorite meal!
      </h6>

      <Button
        variant="primary"
        href="tel:+919700110085"
        className="gap-2 text-xl"
      >
        <FaPhone />
        <span>+91 97001 10085</span>
      </Button>
    </section>
  );
}

export default CTABanner;
