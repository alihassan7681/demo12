export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  disabled,
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A98B76] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    primary: "bg-[#A98B76] text-white hover:bg-[#8f6f5c]",
    secondary: "border border-[#ccb79d] bg-[#F3E4C9] text-[#2C1A0E] hover:bg-[#ead9bf]",
    ghost: "text-[#2C1A0E] hover:bg-[#ead9bf]",
    danger: "bg-red-600 text-white hover:bg-red-700",
    outline: "border-2 border-[#A98B76] text-[#2C1A0E] hover:bg-[#ead9bf]",
  };
  return (
    <button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.primary} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
