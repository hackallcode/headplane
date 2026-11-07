import { LoaderCircle } from "lucide-react";

export default function Spinner() {
  return <LoaderCircle aria-label="Loading" className="text-faint size-3.5 animate-spin" />;
}
