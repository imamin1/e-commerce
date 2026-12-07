import { Search } from "lucide-react";

export default function SearchBox() {
  return (
    <div className="flex w-md items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-2 shadow-lg backdrop-blur-xl transition-all duration-300 focus-within:border-white/40 focus-within:bg-white/15 focus-within:shadow-xl">
      <input
        type="search"
        aria-label="جستجوی محصولات"
        placeholder="نام محصول مورد نظر را وارد کنید"
        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/50"
      />
      <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
    </div>
  );
}
