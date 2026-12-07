
import React from "react";

interface TitlesProps {
  id: number;
  title: string;
}

const Titles = () => {
  const megaMenuItems: TitlesProps[] = [
    { id: 1, title: "خانه" },
    { id: 2, title: "وبلاگ" },
    { id: 3, title: "درباره ما" },
    { id: 4, title: "تماس با ما" },
  ];

  return (
    <div className="flex items-center justify-center gap-4 backdrop-blur-xl">
      {megaMenuItems.map((item) => (
        <div
          key={item.id}
          className="black-white/70 hover:text-white transition-all duration-300 cursor-pointer"
        >
          {item.title}
        </div>
      ))}
    </div>
  );
};

export default Titles;
