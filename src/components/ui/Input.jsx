export default function Input({ label, error, className = "", id, ...props }) {
  const inputId = id || props.name;
  return (
    <label className={`block text-left ${className}`} htmlFor={inputId}>
      {label && <span className="mb-1 block text-xs font-medium text-[#2C1A0E]/80">{label}</span>}
      <input
        id={inputId}
        className={`w-full rounded-lg border px-3 py-2.5 text-sm text-[#2C1A0E] outline-none transition placeholder:text-[#2C1A0E]/40 focus:border-[#A98B76] focus:ring-2 focus:ring-[#A98B76]/20 ${
          error ? "border-red-500" : "border-[#ccb79d] bg-[#F3E4C9]"
        }`}
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
