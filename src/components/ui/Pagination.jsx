import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "./Button.jsx";

export default function Pagination({ page, pages, onPageChange, className = "" }) {
  if (pages <= 1) return null;
  const p = Math.min(Math.max(1, page), pages);
  return (
    <div className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      <Button
        type="button"
        variant="secondary"
        className="!px-2"
        disabled={p <= 1}
        onClick={() => onPageChange(p - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="text-sm text-neutral-600">
        Page {p} of {pages}
      </span>
      <Button
        type="button"
        variant="secondary"
        className="!px-2"
        disabled={p >= pages}
        onClick={() => onPageChange(p + 1)}
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
