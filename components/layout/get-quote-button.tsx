import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { quoteNavigation } from "@/data/navigation";

export function GetQuoteButton({ onSelect }: { onSelect: () => void }) {
  return (
    <Link href={quoteNavigation.href} className="button button--primary quote-button" onClick={onSelect}>
      {quoteNavigation.label}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}
