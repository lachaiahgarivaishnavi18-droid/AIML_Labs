"use client";
import Link from "next/link";

export default function SiteError({reset}: {reset:()=>void}) {
  return <section className="mx-auto max-w-4xl px-5 py-16">
    <h1 className="text-3xl font-semibold">This page could not load</h1>
    <p role="alert" className="mt-4">Try again, or return to the homepage.</p>
    <div className="mt-6 flex flex-wrap gap-4">
      <button type="button" className="rounded-md bg-blue-700 px-4 py-2 text-white" onClick={reset}>Try again</button>
      <Link className="self-center underline" href="/">Return home</Link>
    </div>
  </section>;
}
