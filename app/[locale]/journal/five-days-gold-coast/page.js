import PageShell from "@/components/PageShell";
import Breadcrumbs from "@/components/Breadcrumbs";
import Mark from "@/components/Mark";

export const metadata = {
  title: "Five Days on the Gold Coast: A Slow Itinerary | Drill Tours Ltd",
};

export default function FiveDaysGoldCoast() {
  return (
    <PageShell>
      <Breadcrumbs
        items={[
          ["Home", "/"],
          ["Journal", "/journal"],
          ["Five Days on the Gold Coast", null],
        ]}
      />
      <header className="max-w-[760px] mx-auto px-8 pt-6 pb-10 w-full">
        <div className="font-mono text-[11px] tracking-[2px] text-gold mb-4">
          DESTINATION HIGHLIGHTS
        </div>
        <h1 className="font-display text-[clamp(30px,4.5vw,46px)] leading-tight">
          Five Days on the Gold Coast: A Slow Itinerary
        </h1>
      </header>

      <section className="max-w-[760px] mx-auto px-8 py-16 flex flex-col items-start">
        <div className="border border-neutral-800 px-8 py-10 max-w-[480px]">
          <Mark size={28} />
          <p className="mt-5 text-neutral-300 leading-relaxed">
            This article is being written. Check back soon, or follow Drill Tours on social media
            for an update once it&rsquo;s published.
          </p>
        </div>
      </section>

      <footer className="max-w-[760px] mx-auto px-8 pb-16 w-full">
        <a href="/journal" className="text-xs tracking-wide text-gold border-b border-gold/40">
          ← Back to Journal
        </a>
      </footer>
    </PageShell>
  );
}
