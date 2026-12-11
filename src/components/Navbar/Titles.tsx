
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
    <div className="flex flex-col items-stretch gap-1 px-1 lg:flex-row lg:items-center lg:justify-center lg:gap-4 lg:px-0 lg:backdrop-blur-xl">
      {megaMenuItems.map((item) => (
        <div
          key={item.id}
          className="cursor-pointer rounded-lg px-3 py-2 text-right text-white/80 transition-all duration-300 hover:text-white lg:px-0 lg:py-0 lg:text-center lg:text-white/70"
        >
          {item.title}
        </div>
      ))}
    </div>
  );
};

export default Titles;
