import type { Metadata } from "next";
import { SectionHead } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Privacy",
  description: "What Marvel Guide saves when you visit, in plain words. No accounts and no ads.",
  path: "/privacy",
});

/** Keep this in step with instrumentation-client.ts, the chat route and the quiz and watch-list storage. */
const PARTS: [string, string][] = [
  ["No accounts, no ads", "You never sign in, and we don't sell anything about you."],
  [
    "What stays on your device",
    "Your watch list, quiz scores, Secret Wars guesses and spoiler choice are saved in your browser. Clearing your browser data removes them.",
  ],
  [
    "How we see what's working",
    "We use a service called PostHog to see which pages people open and how they move around them. This can include a replay of a visit. Anything you type is hidden from it.",
  ],
  [
    "When you ask the Watcher",
    "Your question goes to the AI companies that write the answer, OpenAI or Anthropic, and sometimes to a web search service. We save the question and the page you asked from, so we can fix bad answers. Please don't type private details.",
  ],
  [
    "Keeping the chat safe",
    "Cloudflare checks that you're a person, and your internet address is used for a short time to stop people from flooding the chat.",
  ],
  ["Videos and posters", "Videos come from YouTube and many posters from The Movie Database, so those sites can see that your browser loaded them."],
];

export default function PrivacyPage() {
  return (
    <main>
      <section>
        <div className="wrap">
          <SectionHead title="Privacy," accent="in plain words" lede="Marvel Guide is a free fan site. Here is everything it saves when you visit." />
          <div className="chapters words">
            {PARTS.map(([h, p]) => (
              <article key={h}>
                <h2>{h}</h2>
                <p>{p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
