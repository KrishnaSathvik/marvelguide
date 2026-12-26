import type { Metadata } from "next";
import Link from "next/link";
import { SectionHead } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <section>
        <div className="wrap">
          <SectionHead title="Not in" accent="this universe" lede="That page doesn't exist, or it has moved." />
          <p style={{ marginTop: 24 }}>
            <Link href="/" className="btn yellow">
              Go to Home
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
