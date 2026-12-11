import { useState } from "react";
import { Menu, ShoppingBasket, X } from "lucide-react";
import AuthToggle from "./AuthToggle";
import SearchBox from "./SearchBox";
import Titles from "../../Navbar/Titles";
import PhoneContact from "../../Navbar/PhoneContact";
import MegaMenu from "./MegaMenu";
import KompyarWidget from "../../campyar-widget/campyarWidget";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="relative min-h-[470px] w-full overflow-hidden bg-gray-800 text-white sm:min-h-[490px] lg:min-h-screen">

      {/* تصویر پس‌زمینه */}
      <img
        src="/images/camp.png"
        alt=""
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* لایه تاریک */}
      <div className="absolute inset-0 z-0 bg-black/25"></div>

      {/* ردیف بالای Navbar */}
      <div className="relative z-10 flex  w-full items-center justify-around gap-3 px-4 py-3 sm:px-6 lg:px-12 lg:py-4">

        <div className="flex min-w-0 flex-1 items-center gap-3 lg:gap-4">
          <a href="/" aria-label="صفحه اصلی" className="shrink-0">
            <img
              src="/images/LOGO.png"
              alt="لوگوی فروشگاه"
              className="h-9 w-28 object-contain sm:h-11 sm:w-40 lg:h-12 lg:w-52"
            />
          </a>
          <div className="hidden md:block md:w-full md:max-w-md">
            <SearchBox />
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden border-l-2 border-primary pl-4 md:block">
            <AuthToggle />
          </div>

          <button type="button" aria-label="سبد خرید" className="rounded-lg p-1.5 transition-colors hover:bg-white/10">
            <ShoppingBasket className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
          </button>
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="rounded-lg p-1.5 transition-colors hover:bg-white/10 lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {/* جستجوی موبایل و تبلت */}
      <div className="relative z-10 px-4 pb-3 md:hidden">
        <SearchBox />
      </div>

      {/* ردیف دوم - منو */}
      <div className="relative z-30 mx-auto hidden w-full flex-row items-center justify-between px-6 py-2 text-black backdrop-blur-lg sm:px-8 lg:flex lg:px-12">
        <MegaMenu />
        <Titles />
        <PhoneContact />
      </div>

      {/* منوی کشویی موبایل */}
      {isMobileMenuOpen && (
        <nav
          className="relative z-40 mx-4 mb-4 rounded-2xl border border-white/15 bg-gray-900/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
          aria-label="منوی اصلی"
          dir="rtl"
        >
          <div className="mb-3 border-b border-white/10 pb-3 md:hidden">
            <AuthToggle />
          </div>
          <div className="mb-2 rounded-xl border border-white/10 bg-white/5 px-2">
            <MegaMenu />
          </div>
          <div className="text-white">
            <Titles />
          </div>
          <div className="mt-4 border-t border-white/10 pt-4">
            <PhoneContact />
          </div>
        </nav>
      )}

      <div className="absolute inset-x-0 bottom-3 z-20 px-2 sm:bottom-4 sm:px-4 lg:bottom-6">
        <KompyarWidget />
      </div>
    </header>
  );
}