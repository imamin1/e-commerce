import { useRef, useState } from "react";
import { Search, X } from "lucide-react";

export default function SearchBox() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex w-full items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 shadow-lg backdrop-blur-xl transition-all duration-300 focus-within:border-white/40 focus-within:bg-white/15 focus-within:shadow-xl sm:px-4">
      <input
        ref={inputRef}
        type="search"
        aria-label="جستجوی محصولات"
        placeholder="نام محصول مورد نظر را وارد کنید"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="search-input w-full bg-transparent text-sm text-white outline-none selection:bg-primary selection:text-gray-900 placeholder:text-white/50"
      />
      {query && (
        <button
          type="button"
          aria-label="پاک کردن جستجو"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
          className="shrink-0 rounded-full p-1 text-primary transition-colors hover:bg-white/10"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      )}
      <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
    </div>
  );
}
