import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CupSoda, MapPin, Navigation, Clock, Leaf, Citrus, Phone, IceCreamCone, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { menu, compactHours, sizes, PHONE, INSTAGRAM, type L } from "@/lib/menu";

const MAPS_URL = "https://www.google.com/maps/place/?q=place_id:0x3e350fdbf2ce1d9f:0xb0066bebc6716e72";
const EMBED = "https://www.google.com/maps?q=27.0972376,49.5724476&z=16&output=embed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guvella جوفيلا — Juices & Ice Cream in Al Jubail" },
      { name: "description", content: "Fresh juices, mojitos, fruit salads, shakes and ice cream in Al Huwaylat, Al Jubail." },
      { property: "og:title", content: "Guvella جوفيلا — Al Jubail" },
      { property: "og:description", content: "Fresh juices, mojitos, fruit salads, shakes and ice cream in Al Huwaylat, Al Jubail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "en" | "ar";
const T = {
  home: { en: "Home", ar: "الرئيسية" },
  visit: { en: "Visit us", ar: "زورونا" },
  tagline: { en: "Juices · Ice Cream · and more", ar: "عصائر · آيس كريم · والمزيد" },
  heroText: { en: "Fresh juices, creamy shakes, mojitos and fruit salads in the heart of Al Huwaylat.", ar: "عصائر طازجة، ميلك شيك، موهيتو وسلطات فواكه في قلب الحويلات." },
  directions: { en: "Get directions", ar: "الاتجاهات" },
  seeMenu: { en: "See the menu", ar: "شاهد المنيو" },
  call: { en: "Call us", ar: "اتصل بنا" },
  menu: { en: "Our Menu", ar: "المنيو" },
  kcal: { en: "kcal", ar: "سعرة" },
  sar: { en: "SAR", ar: "ر.س" },
  note: { en: "Calories are estimates, listed in the same size order as the prices.", ar: "السعرات تقديرية وبنفس ترتيب الأحجام والأسعار." },
  come: { en: "Come say hi", ar: "تفضلوا بزيارتنا" },
  address: { en: "Al Huwaylat, Al Jubail 31961, Saudi Arabia", ar: "الحويلات، الجبيل 31961، السعودية" },
  hours: { en: "Opening hours", ar: "أوقات العمل" },
  open: { en: "Open in Google Maps", ar: "افتح في خرائط جوجل" },
  name: { en: "Guvella", ar: "جوفيلا" },
  marquee: { en: "Good vibes ✦ Fresh flavors ✦ Sweet moments ✦", ar: "أجواء حلوة ✦ نكهات طازجة ✦ لحظات سعيدة ✦" },
} satisfies Record<string, L>;

const features = [
  { icon: Citrus, t: { en: "Fresh juices", ar: "عصائر طازجة" }, d: { en: "Real fruit, squeezed and blended to order.", ar: "فواكه حقيقية تُعصر وتُخلط عند الطلب." } },
  { icon: CupSoda, t: { en: "Shakes & mojitos", ar: "شيك وموهيتو" }, d: { en: "Creamy milkshakes, protein shakes and fizzy mojitos.", ar: "ميلك شيك، بروتين شيك وموهيتو منعش." } },
  { icon: IceCreamCone, t: { en: "Ice cream & salads", ar: "آيس كريم وسلطات" }, d: { en: "Fruit salads and daily ice cream flavors.", ar: "سلطات فواكه ونكهات آيس كريم يومية." } },
];

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeSection, setActiveSection] = useState("home");
  const [activeCategories, setActiveCategories] = useState<number[]>([]);
  const headerRef = useRef<HTMLElement>(null);
  const categoryRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 80;
      const categoryHeight = categoryRef.current?.getBoundingClientRect().height ?? 60;
      document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);
      document.documentElement.style.setProperty("--category-height", `${categoryHeight}px`);
      const line = headerHeight + 32;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const section = atBottom ? "visit" : ["home", "menu", "visit"].filter(id => {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        return rect && rect.top <= line;
      }).at(-1);
      setActiveSection(section ?? "home");
      setActiveCategories(menu.flatMap((_, k) => {
        const rect = document.getElementById(`sec-${k}`)?.getBoundingClientRect();
        return rect && rect.bottom > headerHeight + categoryHeight + 12 && rect.top < window.innerHeight - 24 ? [k] : [];
      }));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(onScroll);
    if (headerRef.current) observer.observe(headerRef.current);
    if (categoryRef.current) observer.observe(categoryRef.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [lang]);
  useEffect(() => {
    let s: string | null = null;
    try { s = localStorage.getItem("lang"); } catch { /* Storage may be unavailable. */ }
    if (s === "ar" || s === "en") setLang(s);
  }, []);
  useEffect(() => {
    try { localStorage.setItem("lang", lang); } catch { /* Switching still works without storage. */ }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useReveal(lang);
  const t = (x: L) => x[lang];

  return (
    <main className="overflow-x-clip">
      <header ref={headerRef} className="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 py-3">
          <a href="#home" className="font-display text-2xl text-primary">{t(T.name)}</a>
          <nav aria-label={lang === "en" ? "Page sections" : "أقسام الصفحة"} className="page-navigation order-3 flex w-full items-center justify-center gap-5 sm:order-none sm:w-auto">
            {([ ["home", T.home], ["menu", T.menu], ["visit", T.visit] ] as const).map(([id, label]) => (
              <Button key={id} asChild variant="ghost" className="section-link rounded-none px-1 hover:bg-transparent hover:text-primary">
                <a href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} data-active={activeSection === id}>{t(label)}</a>
              </Button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div dir="ltr" className="relative flex rounded-full border border-border bg-card p-1 text-sm" role="group" aria-label="Language">
              <span className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-primary transition-all duration-300 ${lang === "en" ? "start-1" : "start-1/2"}`} />
              {(["en", "ar"] as const).map((l) => (
                <Button variant="ghost" size="sm" key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
                  className={`relative z-10 w-12 rounded-full py-1 transition-colors hover:bg-transparent ${lang === l ? "text-primary-foreground" : "text-muted-foreground"}`}>
                  {l === "en" ? "EN" : "عربي"}
                </Button>
              ))}
            </div>
            <Button asChild variant="ghost" size="icon" className="text-primary hover:bg-primary/10 hover:text-primary">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><Instagram /></a>
            </Button>
          </div>
        </div>
      </header>

      <section id="home" className="relative flex min-h-screen items-center bg-warm px-5 pt-32 pb-12">
        <div key={lang} className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="animate-rise text-sm tracking-[0.2em] text-muted-foreground">{t(T.tagline)}</p>
            <h1 className="mt-4 font-display text-6xl leading-none text-primary md:text-8xl animate-rise [animation-delay:.15s]">{t(T.name)}</h1>
            <p className="mt-2 text-3xl text-accent animate-rise [animation-delay:.3s]">{lang === "en" ? "جوفيلا" : "Guvella"}</p>
            <p className="mt-6 max-w-md text-lg text-muted-foreground animate-rise [animation-delay:.45s]">{t(T.heroText)}</p>
            <div className="mt-8 flex flex-wrap gap-3 animate-rise [animation-delay:.6s]">
              <a href="#menu" className="rounded-full bg-primary px-6 py-3 text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft">{t(T.seeMenu)}</a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 transition hover:-translate-y-0.5 hover:bg-secondary">
                <Phone className="h-4 w-4" /> <span dir="ltr">{PHONE}</span>
              </a>
            </div>
          </div>
          <div className="relative mx-auto animate-rise [animation-delay:.4s]">
            <div className="absolute -top-14 left-1/2 flex -translate-x-1/2 gap-3">
              {[0, 0.8, 1.6].map((d) => (
                <span key={d} className="h-10 w-3 rounded-full bg-accent/40 blur-sm animate-steam" style={{ animationDelay: `${d}s` }} />
              ))}
            </div>
            <div className="flex h-64 w-64 items-center justify-center rounded-full bg-secondary shadow-soft md:h-80 md:w-80 animate-floaty">
              <CupSoda className="h-28 w-28 text-accent" strokeWidth={1.2} />
            </div>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground" dir="ltr">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-xl">
          {Array.from({ length: 10 }).map((_, k) => <span key={k}>{t(T.marquee)}</span>)}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, t: ti, d }, k) => (
            <div key={ti.en} className="reveal group rounded-3xl border border-border bg-card p-8 transition duration-500 hover:-translate-y-2 hover:shadow-soft" style={{ transitionDelay: `${k * 120}ms` }}>
              <Icon className="h-10 w-10 text-accent transition duration-500 group-hover:rotate-12 group-hover:scale-110" />
              <h3 className="mt-6 font-display text-2xl">{t(ti)}</h3>
              <p className="mt-2 text-muted-foreground">{t(d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="menu" className="page-section bg-card px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="reveal text-center font-display text-4xl text-primary md:text-5xl">{t(T.menu)}</h2>
          <nav ref={categoryRef} aria-label={lang === "en" ? "Menu categories" : "أقسام المنيو"} className="category-navigation sticky z-40 -mx-5 mt-8 flex items-center gap-2 overflow-x-auto border-b border-border bg-card/95 px-5 py-3 backdrop-blur">
            {menu.map((s, k) => (
              <Button asChild variant="outline" key={s.title.en} className={`category-tab shrink-0 rounded-full px-4 ${activeCategories.includes(k) && activeSection === "menu" ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "bg-transparent hover:border-primary hover:bg-primary/10 hover:text-primary"}`}>
                <a href={`#sec-${k}`} aria-current={activeCategories.includes(k) && activeSection === "menu" ? "location" : undefined}>{t(s.title)}</a>
              </Button>
            ))}
          </nav>
          <div className="menu-columns mt-8 grid items-start gap-8 md:grid-cols-2">
            {[0, 1].map(column => <div key={column} className="menu-column space-y-8">
            {menu.map((s, k) => k % 2 === column && (
              <div key={s.title.en} id={`sec-${k}`} className="menu-category reveal rounded-3xl border border-border bg-background p-6 transition duration-500 hover:shadow-soft">
                <h3 className={`rounded-full px-5 py-2 text-center font-bold tracking-wide text-primary-foreground ${k % 2 ? "bg-accent" : "bg-primary"}`}>{t(s.title)}</h3>
                {s.note && <p className="mt-3 text-center text-sm text-muted-foreground">{t(s.note)}</p>}
                <div className="mt-4 space-y-5">
                  {s.groups.map((g, gi) => (
                    <div key={gi} className="border-s-2 border-primary/30 ps-4">
                      <div className="mb-2 flex flex-wrap gap-2">
                        {g.prices.map(([sz, p]) => (
                          <span key={sz} className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-accent">
                            {sizes[sz][lang] && `${sizes[sz][lang]} · `}{p} {t(T.sar)}
                          </span>
                        ))}
                      </div>
                      <ul className="space-y-2">
                        {g.items.map((it) => (
                          <li key={it.name.en} className="group">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                              <span className="font-bold transition group-hover:text-accent">{t(it.name)}</span>
                              {it.kcal && <span className="text-xs text-muted-foreground" dir="ltr">{it.kcal.replace("per bottle", lang === "ar" ? "للعبوة" : "per bottle")} {t(T.kcal)}</span>}
                            </div>
                            {it.desc && <p className="text-sm text-accent/80">{t(it.desc)}</p>}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            </div>)}
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">{t(T.note)}</p>
        </div>
      </section>

      <section id="visit" className="page-section bg-secondary px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div className="reveal">
            <h2 className="font-display text-4xl text-primary md:text-5xl">{t(T.come)}</h2>
            <ul className="mt-8 space-y-4 text-lg">
              <li className="flex gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" /> {t(T.address)}</li>
              <li className="flex gap-3"><Phone className="mt-1 h-5 w-5 shrink-0 text-accent" /> <a href={`tel:${PHONE}`} dir="ltr" className="hover:text-accent">{PHONE}</a></li>
            </ul>
            <div className="mt-6 rounded-2xl bg-card p-5">
              <p className="mb-3 flex items-center gap-2 font-bold"><Clock className="h-5 w-5 text-accent" /> {t(T.hours)}</p>
              <ul className="space-y-1 text-sm">
                {compactHours.map((h) => (
                  <li key={h.day.en} className="flex justify-between gap-4"><span>{t(h.day)}</span><span className="text-muted-foreground">{t(h.time)}</span></li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild variant="outline" size="lg" className="rounded-full">
                <a href={INSTAGRAM} target="_blank" rel="noreferrer"><Instagram /> @guvella.sa</a>
              </Button>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft">
                <Navigation className="h-4 w-4" /> {t(T.open)}
              </a>
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft">
                <Phone className="h-4 w-4" /> {t(T.call)}
              </a>
            </div>
          </div>
          <div className="reveal overflow-hidden rounded-3xl border border-border shadow-soft" style={{ transitionDelay: "150ms" }}>
            <iframe title="Guvella location" src={EMBED} className="h-80 w-full md:h-full md:min-h-96" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      <footer className="px-5 py-10 text-center text-sm text-muted-foreground">
        <Leaf className="mx-auto mb-2 h-5 w-5 text-primary" />
        <span className="font-display text-lg text-primary">Guvella</span> · جوفيلا · <span dir="ltr">{PHONE}</span>
      </footer>
    </main>
  );
}
