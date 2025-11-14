import Image from "next/image";
import { BsGeoAlt, BsTelephone, BsWhatsapp } from "react-icons/bs";

function Footer() {
  return (
    <footer>
      {/* Top */}
      <div className="max-w-6xl mx-auto flex flex-wrap items-start justify-between gap-12 py-12 px-6">
        <div className="flex-col flex gap-8">
          <div className="logo flex items-center gap-4">
            <Image
              src={"/logo.png"}
              width={60}
              height={50}
              alt="pizzadotin logo"
              className="aspect-video object-cover"
            />
            <span className="text-accent text-3xl font-semibold leading-none">
              PizzaDotIn
            </span>
          </div>

          <div className="space-y-2 text-secondary">
            <p>Your neighbourhood bite.</p>
            <p>Bringing your comfort food without the uncomfortable bill.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-12 lg:gap-30 text-sm font-semibold">
          <div className="space-y-6">
            <h6 className="text-[1rem] font-normal">Navigate</h6>
            <nav className="flex flex-col gap-4">
              <a
                href={"/"}
                className={`hover:text-primary transition ease-out duration-300 text-foreground`}
              >
                Home
              </a>

              <a
                href={"/menu"}
                className={`hover:text-primary transition ease-out duration-300 text-foreground`}
              >
                Menu
              </a>

              <a
                href={"/contact"}
                className={`hover:text-primary transition ease-out duration-300 text-foreground`}
              >
                Contact
              </a>
            </nav>
          </div>

          <div className="space-y-6">
            <h6 className="text-[1rem] font-normal">Contact us</h6>

            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="tel:+919700110085"
                  className="hover:text-primary flex gap-2"
                >
                  <BsTelephone />
                  <span>+91 97001 10085</span>
                </a>
              </li>

              <li>
                <a
                  href="https://wa.me/+919700110085"
                  className="hover:text-primary flex gap-2"
                >
                  <BsWhatsapp />
                  <span>+91 97001 10085</span>
                </a>
              </li>

              <li>
                <a
                  href="https://maps.app.goo.gl/yNNcF7fkrMcvr6TH7"
                  target="_blank"
                  className="hover:text-primary flex gap-2"
                >
                  <BsGeoAlt />
                  <span className="max-w-3xs text-pretty">
                    D-12, Bhai Ji Market, Bishanpura Sector 58, Noida, Uttar
                    Pradesh, 201309
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-6xl mx-auto flex items-center justify-center sm:justify-between gap-4 flex-wrap px-4 py-6 border-t border-foreground/30 text-xs text-foreground/80">
        <p>&copy; PizzaDotIn. All rights reserved.</p>

        <ul className="flex items-center gap-8">
          <li>
            <a href="#" className="hover:text-secondary">
              Terms of Service
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-secondary">
              Privacy Policy
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
