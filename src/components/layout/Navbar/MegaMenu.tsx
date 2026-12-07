
import { useState } from "react";
import { categories, type Category } from "../../../data/category";
import { ChevronLeft, Link, Menu } from "lucide-react";

export default function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSubCategory, setActiveSubCategory] =
    useState<Category | null>(null);

  const handleCategory = (category: Category) => {
    setActiveCategory(category);
    setActiveSubCategory(null);
  };

  const handleSubCategory = (category: Category) => {
    setActiveSubCategory(category);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveCategory(null);
    setActiveSubCategory(null);
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={closeMenu}
    >
      {/* آیکون دسته‌بندی */}
      <div className="flex gap-2 items-center cursor-pointer">
        <button
        type="button"
        aria-label="دسته‌بندی محصولات"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex items-center justify-center rounded-lg p-3
        text-gray-700 transition-colors hover:bg-primery-100"
      >
        <Menu size={26} />
      </button>
      <span>دسته بندی محصولات</span>
      </div>

      {/* منوی دسته‌بندی */}
      {isOpen && (
        <div
          className="absolute right-0 top-full z-50 flex w-max overflow-hidden
          rounded-xl border border-gray-200 bg-white shadow-xl"
          dir="rtl"
        >
          {/* ستون اول */}
          <div className="w-60 shrink-0 border-l border-gray-200 py-3">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.id}
                  type="button"
                  onMouseEnter={() => handleCategory(category)}
                  onClick={() => handleCategory(category)}
                  className={`flex w-full items-center justify-between
                    px-4 py-3 text-right transition-colors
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
                <Link
                  key={item.id}
                  to={`/category/${item.slug}`}
                  onClick={closeMenu}
                  className="block px-4 py-3 text-gray-700
                    transition-colors hover:bg-gray-100"
                >
                  {item.title}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
