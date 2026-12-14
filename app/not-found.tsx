import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return <Container className="py-16 sm:py-24">
    <h1 className="text-4xl font-semibold">Page not found</h1>
    <p className="mt-4 text-muted">The page may have moved or is no longer available.</p>
    <nav aria-label="Recovery links" className="mt-6 flex flex-wrap gap-5">
      <Link className="underline underline-offset-4" href="/">Return home</Link>
      <Link className="underline underline-offset-4" href="/contact">Contact AIML Labs</Link>
    </nav>
  </Container>;
}
