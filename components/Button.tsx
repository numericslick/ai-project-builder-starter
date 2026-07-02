type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  type?: "button" | "submit";
};

export default function Button({
  children,
  variant = "primary",
  type = "button",
}: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition";

  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
  };

  return (
    <button type={type} className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
}
