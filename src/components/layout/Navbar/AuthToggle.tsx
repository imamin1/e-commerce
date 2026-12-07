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
    <div className="ml-4 flex items-center gap-1 rounded-4xl border border-white/20 bg-white/10 p-1 shadow-lg backdrop-blur-xl">
      {(["login", "register"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => handleChange(item)}
          aria-pressed={active === item}
          className={`rounded-3xl px-5 py-2 text-sm font-medium transition-all duration-300 ${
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
