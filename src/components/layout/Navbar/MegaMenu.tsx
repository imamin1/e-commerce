
import { useCallback, useEffect, useRef, useState } from "react";
import { categories, type Category } from "../../../data/category";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";

export default function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSubCategory, setActiveSubCategory] =
    useState<Category | null>(null);
  const [mobileStep, setMobileStep] = useState<"categories" | "subcategories" | "items">("categories");
  const menuRef = useRef<HTMLDivElement>(null);

  const handleCategory = (category: Category) => {
    setActiveCategory(category);
    setActiveSubCategory(null);
    if (category.children?.length) {
      setMobileStep("subcategories");
    }
  };

  const handleSubCategory = (category: Category) => {
    setActiveSubCategory(category);
    if (category.children?.length) {
      setMobileStep("items");
    }
  };

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    setActiveCategory(null);
    setActiveSubCategory(null);
    setMobileStep("categories");
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeMenu, isOpen]);

  useEffect(() => {
    if (!isOpen || window.matchMedia("(min-width: 1536px)").matches) return;

    const handleOutsidePointer = (event: globalThis.PointerEvent) => {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [closeMenu, isOpen]);

  return (
    <div
      ref={menuRef}
      className="relative block w-full z-100 lg:inline-block lg:w-auto"
      onMouseEnter={() => {
        if (window.matchMedia("(min-width: 1536px)").matches) setIsOpen(true);
      }}
      onMouseLeave={() => {
        if (window.matchMedia("(min-width: 1536px)").matches) closeMenu();
      }}
    >
      {/* آیکون دسته‌بندی */}
      <div className="flex h-11 cursor-pointer items-center gap-2 lg:h-12">
        <button
        type="button"
        aria-label="دسته‌بندی محصولات"
        aria-expanded={isOpen}
        onClick={() => {
          if (window.matchMedia("(min-width: 1536px)").matches) {
            setIsOpen(true);
          } else if (isOpen) {
            closeMenu();
          } else {
            setIsOpen(true);
          }
          setMobileStep("categories");
        }}
        className="flex items-center justify-center rounded-lg p-1.5
        text-white transition-colors hover:bg-primary/10 lg:text-primary"
      >
        <Menu size={26} />
      </button>
      <span className="text-sm text-white/80 lg:text-white/80">دسته بندی محصولات</span>
      </div>

      {/* منوی دسته‌بندی */}
      {isOpen && (
        <>
        <div
          className="absolute right-0 top-full z-50 hidden max-h-[65vh] w-max overflow-y-auto
          rounded-xl border border-gray-200 bg-white shadow-xl 2xl:flex 2xl:max-w-none"
          dir="rtl"
        >
          {/* ستون اول */}
          <div className="w-52 shrink-0 border-l border-gray-200 py-2 sm:w-60 sm:py-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.id}
                  type="button"
                  onMouseEnter={() => handleCategory(category)}
                  onClick={() => handleCategory(category)}
                  className={`flex w-full items-center justify-between
                    px-3 py-2.5 text-right text-sm transition-colors sm:px-4 sm:py-3
                    ${
                      activeCategory?.id === category.id
                        ? "bg-yellow-100 text-black"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={19} />
                    {category.title}
                  </span>

                  <ChevronLeft size={16} />
                </button>
              );
            })}
          </div>

          {/* ستون دوم */}
          {activeCategory?.children?.length ? (
            <div className="w-60 shrink-0 border-l border-gray-200 py-3">
              {activeCategory.children.map((subCategory) => (
                <button
                  key={subCategory.id}
                  type="button"
                  onMouseEnter={() => handleSubCategory(subCategory)}
                  onClick={() => handleSubCategory(subCategory)}
                  className={`flex w-full items-center justify-between
                    px-4 py-3 text-right transition-colors
                    ${
                      activeSubCategory?.id === subCategory.id
                        ? "bg-yellow-100 text-black"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  {subCategory.title}

                  {subCategory.children?.length ? (
                    <ChevronLeft size={16} />
                  ) : null}
                </button>
              ))}
            </div>
          ) : null}

          {/* ستون سوم */}
          {activeSubCategory?.children?.length ? (
            <div className="w-60 shrink-0 py-3">
              {activeSubCategory.children.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={closeMenu}
                  className="block w-full px-4 py-3 text-right text-gray-700
                    transition-colors hover:bg-gray-100"
                >
                  {item.title}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        <div
          className="absolute right-0 top-full z-[100] hidden w-[min(92vw,720px)] max-w-[calc(100vw-2rem)] pt-2 md:block 2xl:hidden"
          dir="rtl"
        >
          <section
            aria-labelledby="tablet-category-menu-title"
            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl shadow-black/30"
          >
            <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
              <h2
                id="tablet-category-menu-title"
                className="text-base font-semibold text-gray-900"
              >
                دسته‌بندی محصولات
              </h2>
              <button
                type="button"
                aria-label="بستن دسته‌بندی محصولات"
                onClick={closeMenu}
                className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-primary"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </header>
            <div className="grid max-h-[min(65vh,520px)] grid-cols-3 divide-x divide-x-reverse divide-gray-200">
              <div className="overflow-y-auto py-2">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleCategory(category)}
                      className={`flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-right text-sm transition-colors ${
                        activeCategory?.id === category.id
                          ? "bg-yellow-100 text-gray-950"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <Icon size={17} className="shrink-0" />
                        <span className="truncate">{category.title}</span>
                      </span>
                      {category.children?.length ? <ChevronLeft size={15} /> : null}
                    </button>
                  );
                })}
              </div>
              <div className="overflow-y-auto py-2">
                {activeCategory?.children?.length ? (
                  activeCategory.children.map((subCategory) => (
                    <button
                      key={subCategory.id}
                      type="button"
                      onClick={() => handleSubCategory(subCategory)}
                      className={`flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-right text-sm transition-colors ${
                        activeSubCategory?.id === subCategory.id
                          ? "bg-yellow-100 text-gray-950"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="truncate">{subCategory.title}</span>
                      {subCategory.children?.length ? <ChevronLeft size={15} /> : null}
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-4 text-sm text-gray-400">
                    یک دسته‌بندی را انتخاب کنید.
                  </p>
                )}
              </div>
              <div className="overflow-y-auto py-2">
                {activeSubCategory?.children?.length ? (
                  activeSubCategory.children.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={closeMenu}
                      className="flex min-h-11 w-full items-center px-3 py-2 text-right text-sm text-gray-700 transition-colors hover:bg-gray-100"
                    >
                      {item.title}
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-4 text-sm text-gray-400">
                    {activeCategory
                      ? "زیردسته‌ای برای نمایش وجود ندارد."
                      : "ابتدا یک زیر‌دسته انتخاب کنید."}
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
        <div
          className="relative z-50 mt-1 max-h-[55vh] w-full overflow-y-auto rounded-xl border border-white/15 bg-white shadow-xl md:hidden"
          dir="rtl"
        >
          {mobileStep === "categories" ? (
            <div className="py-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleCategory(category)}
                    className="flex min-h-12 w-full items-center justify-between px-4 py-3 text-right text-gray-800 transition-colors hover:bg-gray-100"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={19} />
                      {category.title}
                    </span>
                    {category.children?.length ? <ChevronLeft size={16} /> : null}
                  </button>
                );
              })}
            </div>
          ) : null}

          {mobileStep === "subcategories" && activeCategory ? (
            <div className="py-2">
              <button
                type="button"
                onClick={() => setMobileStep("categories")}
                className="flex min-h-12 w-full items-center gap-2 border-b border-gray-200 px-4 py-3 text-right text-primary"
              >
                <ChevronRight size={18} />
                بازگشت به دسته‌بندی‌ها
              </button>
              <p className="px-4 pb-1 pt-3 text-sm text-gray-500">{activeCategory.title}</p>
              {activeCategory.children?.map((subCategory) => (
                <button
                  key={subCategory.id}
                  type="button"
                  onClick={() => handleSubCategory(subCategory)}
                  className="flex min-h-12 w-full items-center justify-between px-4 py-3 text-right text-gray-800 transition-colors hover:bg-gray-100"
                >
                  {subCategory.title}
                  {subCategory.children?.length ? <ChevronLeft size={16} /> : null}
                </button>
              ))}
            </div>
          ) : null}

          {mobileStep === "items" && activeCategory && activeSubCategory ? (
            <div className="py-2">
              <button
                type="button"
                onClick={() => setMobileStep("subcategories")}
                className="flex min-h-12 w-full items-center gap-2 border-b border-gray-200 px-4 py-3 text-right text-primary"
              >
                <ChevronRight size={18} />
                بازگشت به {activeCategory.title}
              </button>
              <p className="px-4 pb-1 pt-3 text-sm text-gray-500">{activeSubCategory.title}</p>
              {activeSubCategory.children?.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={closeMenu}
                  className="flex min-h-12 w-full items-center px-4 py-3 text-right text-gray-800 transition-colors hover:bg-gray-100"
                >
                  {item.title}
                </button>
              ))}
            </div>
          ) : null}
        </div>
        </>
      )}
    </div>
  );
}
