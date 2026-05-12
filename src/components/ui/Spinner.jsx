import { Loader2 } from "lucide-react";

export default function Spinner({ className = "h-8 w-8 text-orange-500" }) {
  return <Loader2 className={`animate-spin ${className}`} aria-hidden />;
}
