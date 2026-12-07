import { ShoppingBasket } from "lucide-react";
import AuthToggle from "./AuthToggle";
import SearchBox from "./SearchBox";
import Titles from "../../Navbar/Titles";
import PhoneContact from "../../Navbar/PhoneContact";
import MegaMenu from "./MegaMenu";

export default function Navbar() {
  return (
    <>
    <header className="flex items-center justify-between bg-gray-800 px-12 p-4 text-white">
      <div className="flex items-center space-x-4">
        <a href="/" aria-label="رفتن به صفحه اصلی" className="shrink-0">
          <img
            src="/image/LOGO.png"
            alt="لوگوی فروشگاه"
            className="h-12 w-52 object-contain"
          />
        </a>
        <SearchBox />
      </div>
      <div className="flex items-center space-x-4">
        <div className="border-l-2 border-primary pl-4 backdrop-blur-xl">
          <AuthToggle />
        </div>
        <span aria-hidden="true">
          <ShoppingBasket className="h-8 w-8" />
        </span>
      </div>
    </header>
    <div className="flex flex-row items-center justify-between bg-primary px-12 py-2 text-black">
      <MegaMenu />
      <Titles />
      <PhoneContact/>
    </div>
      
      </>
  );
}
