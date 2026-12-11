import { useState } from "react";

type AuthToggleProps = {
  onChange?: (value: "login" | "register") => void;
};

export default function AuthToggle({ onChange }: AuthToggleProps) {
  const [active, setActive] = useState<"login" | "register">("login");

  const handleChange = (value: "login" | "register") => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <div
      role="tablist"
      aria-label="ورود یا ثبت نام"
      className="flex w-full items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 shadow-lg backdrop-blur-xl md:w-auto"
    >
      {(["login", "register"] as const).map((item) => (
        <button
          key={item}
          type="button"
          role="tab"
          onClick={() => handleChange(item)}
          aria-pressed={active === item}
          className={`min-w-20 flex-1 rounded-full px-4 py-2 text-sm transition-all duration-300 md:flex-none ${
            active === item
              ? "bg-primary text-white shadow-md"
              : "text-white/60 hover:text-white"
          }`}
        >
          {item === "login" ? "ورود" : "ثبت نام"}
        </button>
      ))}
    </div>
  );
}
