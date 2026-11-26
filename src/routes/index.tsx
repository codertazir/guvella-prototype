import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { CupSoda as Coffee, MapPin, Navigation, Clock, Leaf, Citrus as Croissant } from "lucide-react";

const MAPS_URL =
  "https://www.google.com/maps/place/?q=place_id:0x3e350fdbf2ce1d9f:0xb0066bebc6716e72";
const EMBED = "https://www.google.com/maps?q=27.0972376,49.5724476&z=16&output=embed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jovilla جوفيلا — Juice Shop in Al Huwaylat, Al Jubail" },
      { name: "description", content: "Fresh-squeezed juices, smoothies and cocktails in Al Huwaylat, Al Jubail." },
      { property: "og:title", content: "Jovilla جوفيلا — Al Jubail" },
      { property: "og:description", content: "Fresh-squeezed juices, smoothies and cocktails in Al Huwaylat, Al Jubail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const items = [
  { icon: Coffee, title: "Fresh juices", text: "Orange, mango, pomegranate and more — squeezed to order." },
  { icon: Croissant, title: "Smoothies & cocktails", text: "Thick, fruity blends layered with fresh fruit and cream." },
  { icon: Leaf, title: "Real fruit only", text: "Picked fresh daily, never from concentrate." },
];

function Index() {
  useReveal();
  return (
    <main className="overflow-x-hidden">
      <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-background/70 border-b border-border animate-rise">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <span className="font-display text-2xl text-primary">Jovilla</span>
          <a href="#visit" className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground transition hover:scale-105 hover:shadow-soft">
            Visit us
          </a>
        </div>
      </header>

      <section className="relative flex min-h-screen items-center bg-warm px-5 pt-24">
        <div className="pointer-events-none absolute right-6 top-32 h-28 w-28 rounded-full bg-accent/30 blur-2xl animate-floaty" />
        <div className="pointer-events-none absolute bottom-24 left-4 h-40 w-40 rounded-full bg-primary/15 blur-3xl animate-floaty [animation-delay:2s]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="animate-rise text-sm uppercase tracking-[0.3em] text-muted-foreground">Al Huwaylat · Al Jubail</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-primary md:text-8xl animate-rise [animation-delay:.15s]">
              Jovilla
            </h1>
            <p className="mt-2 text-4xl text-accent animate-rise [animation-delay:.3s]" dir="rtl">جوفيلا</p>
            <p className="mt-6 max-w-md text-lg text-muted-foreground animate-rise [animation-delay:.45s]">
              Freshly squeezed juices, creamy smoothies and fruity cocktails in the heart of Al Huwaylat.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-rise [animation-delay:.6s]">
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft">
                <Navigation className="h-4 w-4" /> Get directions
              </a>
              <a href="#about" className="rounded-full border border-border px-6 py-3 transition hover:-translate-y-0.5 hover:bg-secondary">
                Discover
              </a>
            </div>
          </div>
          <div className="relative mx-auto animate-rise [animation-delay:.4s]">
            <div className="absolute -top-14 left-1/2 flex -translate-x-1/2 gap-3">
              {[0, 0.8, 1.6].map((d) => (
                <span key={d} className="h-12 w-2 rounded-full bg-muted-foreground/30 blur-sm animate-steam" style={{ animationDelay: `${d}s` }} />
              ))}
            </div>
            <div className="flex h-64 w-64 items-center justify-center rounded-full bg-card shadow-soft md:h-80 md:w-80 animate-floaty">
              <Coffee className="h-28 w-28 text-primary" strokeWidth={1.2} />
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>Jovilla ✦ جوفيلا ✦ Fresh Juice ✦ عصير طازج ✦</span>
          ))}
        </div>
      </div>

      <section id="about" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="reveal font-display text-4xl text-primary md:text-5xl">Squeezed fresh, every time</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="reveal group rounded-3xl border border-border bg-card p-8 transition duration-500 hover:-translate-y-2 hover:shadow-soft" style={{ transitionDelay: `${i * 120}ms` }}>
              <Icon className="h-10 w-10 text-accent transition duration-500 group-hover:rotate-12 group-hover:scale-110" />
              <h3 className="mt-6 font-display text-2xl">{title}</h3>
              <p className="mt-2 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="visit" className="bg-secondary px-5 py-24">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div className="reveal">
            <h2 className="font-display text-4xl text-primary md:text-5xl">Come say hi</h2>
            <ul className="mt-8 space-y-5 text-lg">
              <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 text-accent" /> Al Huwaylat, Al Jubail 31961, Saudi Arabia</li>
              <li className="flex gap-3"><Clock className="mt-1 h-5 w-5 text-accent" /> Open daily — see Google Maps for today's hours</li>
            </ul>
            <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft">
              <Navigation className="h-4 w-4" /> Open in Google Maps
            </a>
          </div>
          <div className="reveal overflow-hidden rounded-3xl border border-border shadow-soft" style={{ transitionDelay: "150ms" }}>
            <iframe title="Jovilla location" src={EMBED} className="h-80 w-full md:h-full md:min-h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 text-center text-sm text-muted-foreground">
        <span className="font-display text-lg text-primary">Jovilla</span> · جوفيلا · Al Jubail
      </footer>
    </main>
  );
}
