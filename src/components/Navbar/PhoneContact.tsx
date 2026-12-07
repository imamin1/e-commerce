
import { Phone } from "lucide-react";

const PhoneContact = () => {
  return (
    <a
      href="tel:+989123456789"
      dir="ltr"
      className="flex items-center gap-2 black-white/80 hover:text-primary transition-colors duration-300"
    >
      <Phone size={18} />
      <span className="font-medium text-sm">
        0912 345 6789
      </span>
    </a>
  );
};

export default PhoneContact;
