import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import Button from "../../components/ui/Button.jsx";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <p className="text-8xl font-black text-neutral-200">404</p>
      <h1 className="mt-4 text-2xl font-bold text-neutral-900">Page not found</h1>
      <p className="mt-2 max-w-md text-neutral-600">The page you’re looking for doesn’t exist or was moved.</p>
      <Link to="/" className="mt-8">
        <Button type="button">
          <Home className="h-4 w-4" /> Back home
        </Button>
      </Link>
    </div>
  );
}
