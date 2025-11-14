import Button from "@/components/Button";
import { BsGeoAlt, BsTelephone, BsWhatsapp } from "react-icons/bs";

function ContactInfo() {
  return (
    <section className="max-w-5xl mx-auto px-4 py-20 flex flex-wrap gap-6 justify-center">
      <Button
        href="tel:+919700110085"
        variant="primary"
        className="flex-col gap-6 flex-1 py-10 max-w-2xs basis-3xs"
      >
        <BsTelephone className="text-5xl" />
        <span>+91 97001 10085</span>
      </Button>

      <Button
        href="https://wa.me/+919700110085"
        variant="primary"
        className="flex-col gap-6 flex-1 py-10 max-w-2xs basis-3xs"
      >
        <BsWhatsapp className="text-5xl" />
        <span>WhatsApp</span>
      </Button>

      <Button
        href="https://maps.app.goo.gl/yNNcF7fkrMcvr6TH7"
        variant="primary"
        className="flex-col gap-6 flex-1 py-10 max-w-2xs basis-3xs"
      >
        <BsGeoAlt className="text-5xl" />
        <p>D-12, Bhai Ji Market, Bishanpura</p>
      </Button>
    </section>
  );
}

export default ContactInfo;
