import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  CupSoda,
  MapPin,
  Navigation,
  Clock,
  Citrus,
  Phone,
  IceCreamCone,
  Instagram,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { menu, compactHours, sizes, PHONE, INSTAGRAM, type L } from "@/lib/menu";
import shopAsset from "@/assets/guvella-shop.png.asset.json";
import logoAsset from "@/assets/guvella-logo.png.asset.json";
import promoAsset from "@/assets/guvella-winter-promo.png.asset.json";

const MAPS_URL =
  "https://www.google.com/maps/place/?q=place_id:0x3e350fdbf2ce1d9f:0xb0066bebc6716e72";
const EMBED = "https://www.google.com/maps?q=27.0972376,49.5724476&z=16&output=embed";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guvella جوفيلا — Juices & Ice Cream in Al Jubail" },
      {
        name: "description",
        content:
          "Fresh juices, mojitos, fruit salads, shakes and ice cream in Al Huwaylat, Al Jubail.",
      },
      { property: "og:title", content: "Guvella جوفيلا — Al Jubail" },
      {
        property: "og:description",
        content:
          "Fresh juices, mojitos, fruit salads, shakes and ice cream in Al Huwaylat, Al Jubail.",
      },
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
  location: { en: "Al Huwaylat · Al Jubail", ar: "الحويلات · الجبيل" },
  tagline: { en: "Juices · Ice Cream · and more", ar: "عصائر · آيس كريم · والمزيد" },
  heroText: {
    en: "Fresh juices, creamy shakes, mojitos and fruit salads, made to order in the heart of Al Huwaylat.",
    ar: "عصائر طازجة، ميلك شيك، موهيتو وسلطات فواكه تُحضّر عند الطلب في قلب الحويلات.",
  },
  directions: { en: "Get directions", ar: "الاتجاهات" },
  seeMenu: { en: "Explore the menu", ar: "اكتشف المنيو" },
  call: { en: "Call us", ar: "اتصل بنا" },
  menu: { en: "Our Menu", ar: "المنيو" },
  kcal: { en: "kcal", ar: "سعرة" },
  sar: { en: "SAR", ar: "ر.س" },
  note: {
    en: "Calories are estimates, listed in the same size order as the prices.",
    ar: "السعرات تقديرية وبنفس ترتيب الأحجام والأسعار.",
  },
  come: { en: "Come say hi", ar: "تفضلوا بزيارتنا" },
  address: {
    en: "Al Huwaylat, Al Jubail 31961, Saudi Arabia",
    ar: "الحويلات، الجبيل 31961، السعودية",
  },
  hours: { en: "Opening hours", ar: "أوقات العمل" },
  open: { en: "Open in Google Maps", ar: "افتح في خرائط جوجل" },
  name: { en: "Guvella", ar: "جوفيلا" },
  fresh: { en: "Blended fresh, served happy", ar: "طازج ومنعش، مع كل كوب" },
  shopPhoto: {
    en: "Inside the Guvella juice shop in Al Jubail",
    ar: "داخل محل جوفيلا للعصائر في الجبيل",
  },
  logo: { en: "Guvella juices and ice cream logo", ar: "شعار جوفيلا للعصائر والآيس كريم" },
  madeFresh: { en: "Made fresh", ar: "طازج يوميًا" },
  skipMenu: { en: "Skip menu", ar: "تخطي المنيو" },
  backTop: { en: "Back to top", ar: "العودة للأعلى" },
  promoLabel: { en: "New this season", ar: "جديد هذا الموسم" },
  promoTitle: { en: "#Guvella_Winter_2026", ar: "#شتاء_جوفيلا_٢٠٢٦" },
  promoText: {
    en: "Guvella winter 2026. Made in Jubail, with love.",
    ar: "شتاء جوفيلا ٢٠٢٦. صُنع في الجبيل، بكل حب.",
  },
  promoAlt: {
    en: "Guvella winter 2026 ice cream topped with chocolate curls",
    ar: "آيس كريم شتاء جوفيلا ٢٠٢٦ مع رقائق الشوكولاتة",
  },
  promoCta: { en: "Visit Guvella", ar: "زوروا جوفيلا" },
  openMenu: { en: "Open navigation", ar: "فتح القائمة" },
  closeMenu: { en: "Close navigation", ar: "إغلاق القائمة" },
  menuShortcuts: { en: "Menu scroll shortcuts", ar: "اختصارات تصفح المنيو" },
} satisfies Record<string, L>;

const features = [
  {
    icon: Citrus,
    t: { en: "Fresh juices", ar: "عصائر طازجة" },
    d: {
      en: "Real fruit, squeezed and blended to order.",
      ar: "فواكه حقيقية تُعصر وتُخلط عند الطلب.",
    },
  },
  {
    icon: CupSoda,
    t: { en: "Shakes & mojitos", ar: "شيك وموهيتو" },
    d: {
      en: "Creamy milkshakes, protein shakes and fizzy mojitos.",
      ar: "ميلك شيك، بروتين شيك وموهيتو منعش.",
    },
  },
  {
    icon: IceCreamCone,
    t: { en: "Ice cream & salads", ar: "آيس كريم وسلطات" },
    d: {
      en: "Fruit salads and daily ice cream flavors.",
      ar: "سلطات فواكه ونكهات آيس كريم يومية.",
    },
  },
];

const stripItems: L[] = [
  { en: "Fresh juices", ar: "عصائر طازجة" },
  { en: "Creamy shakes", ar: "ميلك شيك غني" },
  { en: "Fruit salads", ar: "سلطات فواكه" },
  { en: "Fizzy mojitos", ar: "موهيتو منعش" },
  { en: "Ice cream", ar: "آيس كريم" },
  { en: "Protein shakes", ar: "بروتين شيك" },
  { en: "Gathering boxes", ar: "بوكسات التجمعات" },
  { en: "Made in Al Jubail", ar: "صنع بحب في الجبيل" },
];

// Independent desktop columns keep cards compact; CSS restores menu order on mobile.
const desktopColumns = [
  [0, 2, 6],
  [1, 3, 4, 5, 7],
];

const tileColors = ["green", "pink", "sun", "pink", "green", "sun", "pink"] as const;

function BrandTiles({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <span dir="ltr" className={`brand-tiles brand-tiles-${size}`} aria-label="Guvella" role="img">
      {"guvella".split("").map((ch, k) => (
        <span
          key={k}
          aria-hidden="true"
          className={`brand-tile tile-${tileColors[k]}`}
          style={{ animationDelay: `${k * 70}ms` }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach(
          (e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target)),
        ),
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
  const sectionNavRef = useRef<HTMLElement>(null);
  const categoryRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const firstActive = activeCategories[0];

  useEffect(() => {
    if (activeSection !== "menu" || firstActive === undefined) return;
    const nav = categoryRef.current;
    const tab = nav?.querySelector<HTMLElement>(`[data-cat="${firstActive}"]`);
    if (!nav || !tab) return;
    const navRect = nav.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    if (tabRect.left < navRect.left + 8 || tabRect.right > navRect.right - 8) {
      nav.scrollBy({
        left: tabRect.left - navRect.left - (navRect.width - tabRect.width) / 2,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    }
  }, [firstActive, activeSection, lang]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 80;
      const categoryHeight = categoryRef.current?.getBoundingClientRect().height ?? 60;
      const sectionNavHeight = sectionNavRef.current?.getBoundingClientRect().height ?? 48;
      document.documentElement.style.setProperty("--header-height", `${headerHeight}px`);
      document.documentElement.style.setProperty("--category-height", `${categoryHeight}px`);
      document.documentElement.style.setProperty(
        "--section-navigation-height",
        `${sectionNavHeight}px`,
      );
      const line = headerHeight + (window.innerWidth < 640 ? sectionNavHeight + 32 : 32);
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const section = atBottom
        ? "visit"
        : ["home", "menu", "visit"]
            .filter((id) => {
              const rect = document.getElementById(id)?.getBoundingClientRect();
              return rect && rect.top <= line;
            })
            .at(-1);
      setActiveSection(section ?? "home");
      const mobileNavClearance = window.innerWidth < 640 ? sectionNavHeight + 12 : 0;
      setActiveCategories(
        menu.flatMap((_, k) => {
          const rect = document.getElementById(`sec-${k}`)?.getBoundingClientRect();
          return rect &&
            rect.bottom > headerHeight + categoryHeight + mobileNavClearance + 12 &&
            rect.top < window.innerHeight - 24
            ? [k]
            : [];
        }),
      );
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(onScroll);
    if (headerRef.current) observer.observe(headerRef.current);
    if (sectionNavRef.current) observer.observe(sectionNavRef.current);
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
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {
      /* Storage may be unavailable. */
    }
    if (saved === "ar" || saved === "en") setLang(saved);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* Switching still works without storage. */
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useReveal(lang);
  const t = (x: L) => x[lang];

  return (
    <main className="overflow-x-clip">
      <header
        ref={headerRef}
        className="site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-3 sm:flex sm:justify-between">
          <a
            href="#home"
            className={`min-w-0 text-primary ${lang === "en" ? "" : "truncate font-display text-2xl"}`}
          >
            {lang === "en" ? <BrandTiles /> : t(T.name)}
          </a>
          <nav
            ref={sectionNavRef}
            aria-label={lang === "en" ? "Page sections" : "أقسام الصفحة"}
            className="page-navigation hidden items-center gap-3 sm:flex"
          >
            {(
              [
                ["home", T.home],
                ["menu", T.menu],
                ["visit", T.visit],
              ] as const
            ).map(([id, label]) => (
              <Button
                key={id}
                asChild
                variant="ghost"
                className="section-link rounded-full px-3 hover:bg-transparent hover:text-primary sm:rounded-none sm:px-1"
              >
                <a
                  href={`#${id}`}
                  aria-current={activeSection === id ? "location" : undefined}
                  data-active={activeSection === id}
                >
                  {t(label)}
                </a>
              </Button>
            ))}
          </nav>
          <div dir="ltr" className="flex shrink-0 items-center gap-2">
            <div
              dir="ltr"
              className="relative flex rounded-full border border-border bg-card p-1 text-sm"
              role="group"
              aria-label="Language"
            >
              <span
                className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-primary transition-all duration-300 ${lang === "en" ? "start-1" : "start-1/2"}`}
              />
              {(["en", "ar"] as const).map((l) => (
                <Button
                  variant="ghost"
                  size="sm"
                  key={l}
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={`relative z-10 w-10 rounded-full px-0 py-1 transition-colors hover:bg-transparent sm:w-12 ${lang === l ? "text-primary-foreground" : "text-muted-foreground"}`}
                >
                  {l === "en" ? "EN" : "عربي"}
                </Button>
              ))}
            </div>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="shrink-0 text-primary hover:bg-primary/10 hover:text-primary"
            >
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-pages"
              aria-label={mobileOpen ? t(T.closeMenu) : t(T.openMenu)}
              data-open={mobileOpen}
              className="burger grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-soft transition hover:scale-105 hover:bg-primary hover:text-primary-foreground active:scale-95 sm:hidden"
            >
              <span className="burger-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </Button>
          </div>
        </div>
        <div
          id="mobile-pages"
          data-open={mobileOpen}
          className="mobile-pages absolute inset-x-4 top-full mt-2 sm:hidden"
          inert={!mobileOpen}
        >
          <nav
            aria-label={lang === "en" ? "Pages" : "الصفحات"}
            className="flex flex-col gap-1 rounded-3xl border border-border bg-card/95 p-2 shadow-soft backdrop-blur-md"
          >
            {(
              [
                ["home", T.home, "tile-green"],
                ["menu", T.menu, "tile-pink"],
                ["visit", T.visit, "tile-sun"],
              ] as const
            ).map(([id, label, dot], k) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                aria-current={activeSection === id ? "location" : undefined}
                className={`mobile-page-link flex items-center gap-3 rounded-2xl px-4 py-3 font-bold transition hover:bg-muted ${activeSection === id ? "bg-muted text-primary" : ""}`}
                style={{ transitionDelay: mobileOpen ? `${k * 60 + 60}ms` : "0ms" }}
              >
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} aria-hidden="true" />
                {t(label)}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="page-section relative isolate flex min-h-[100svh] items-center overflow-hidden bg-warm px-5 pb-24 pt-36 md:pb-20 md:pt-32"
      >
        <div
          aria-hidden="true"
          className="absolute -start-24 top-1/4 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -end-20 bottom-0 -z-10 h-80 w-80 rounded-full bg-sun/20 blur-3xl"
        />
        <div
          key={lang}
          className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)]"
        >
          <div className="hero-copy min-w-0">
            <p className="flex items-center gap-2 text-sm font-bold tracking-[0.16em] text-muted-foreground animate-rise">
              <MapPin className="h-4 w-4 shrink-0 text-accent" /> {t(T.location)}
            </p>
            <h1
              className={`mt-5 text-primary animate-rise [animation-delay:.12s] ${lang === "en" ? "" : "font-display text-7xl leading-none md:text-9xl"}`}
            >
              {lang === "en" ? <BrandTiles size="lg" /> : t(T.name)}
            </h1>
            <p className="mt-3 text-3xl text-accent animate-rise [animation-delay:.24s]">
              {lang === "en" ? "جوفيلا" : "Guvella"}
            </p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground animate-rise [animation-delay:.36s] md:text-xl">
              {t(T.heroText)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 animate-rise [animation-delay:.48s]">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                {t(T.seeMenu)} <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={`tel:${PHONE}`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3 transition hover:-translate-y-0.5 hover:bg-secondary"
              >
                <Phone className="h-4 w-4" /> <span dir="ltr">{PHONE}</span>
              </a>
            </div>
            <p className="mt-7 flex items-center gap-2 text-sm font-bold text-primary animate-rise [animation-delay:.6s]">
              <Sparkles className="h-4 w-4 text-accent" /> {t(T.fresh)}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-xl animate-rise [animation-delay:.3s]">
            <div
              aria-hidden="true"
              className="absolute -end-5 -top-7 h-24 w-24 rounded-full border-[18px] border-accent/25 animate-floaty"
            />
            <div className="hero-photo relative min-h-[430px] overflow-hidden rounded-[2.5rem] border border-border bg-secondary shadow-soft md:min-h-[560px]">
              <img
                src={shopAsset.url}
                alt={t(T.shopPhoto)}
                width={1536}
                height={1024}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-cover object-center transition duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 end-6 start-36 flex items-end justify-between gap-4 text-primary-foreground md:start-40">
                <div className="min-w-0">
                  <p className="text-sm opacity-80">{t(T.location)}</p>
                  <p className="mt-1 font-display text-2xl">{t(T.tagline)}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <CupSoda className="h-6 w-6" />
                </span>
              </div>
            </div>
            <div className="absolute -bottom-8 -start-3 h-32 w-32 rounded-full border-8 border-background bg-card shadow-soft md:-start-10 md:h-40 md:w-40 animate-floaty">
              <img src={logoAsset.url} alt="" className="h-full w-full rounded-full object-cover" />
            </div>
            <div className="absolute -top-5 start-6 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-primary shadow-soft">
              <Sparkles className="h-4 w-4 text-accent" /> {t(T.madeFresh)}
            </div>
          </div>
        </div>
      </section>

      <div
        className="overflow-hidden border-y border-primary/20 bg-primary py-5 text-primary-foreground"
        dir="ltr"
      >
        <div className="flex w-max animate-marquee items-center gap-12 whitespace-nowrap md:gap-16">
          {[0, 1].map((group) => (
            <div
              key={group}
              aria-hidden={group === 1}
              className="flex items-center gap-12 md:gap-16"
            >
              {stripItems.map((item) => (
                <span
                  key={item.en}
                  className="flex items-center gap-12 font-display text-xl md:gap-16 md:text-2xl"
                >
                  <span>{t(item)}</span>
                  <Sparkles aria-hidden="true" className="h-5 w-5 text-sun" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section aria-labelledby="promo-title" className="mx-auto max-w-6xl px-5 pt-14">
        <div className="reveal promo-card group relative isolate grid overflow-hidden rounded-[2rem] border border-border text-primary-foreground shadow-soft md:grid-cols-[1.1fr_1fr]">
          <img src={promoAsset.url} alt="" aria-hidden="true" loading="lazy" width={1024} height={1536} className="promo-backdrop absolute inset-0 -z-20 h-full w-full object-cover" />
          <div aria-hidden="true" className="promo-tint absolute inset-0 -z-10" />
          <div className="relative flex min-w-0 flex-col justify-center gap-4 p-7 md:p-10">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-bold text-sun-foreground">
              <Sparkles className="h-3.5 w-3.5" /> {t(T.promoLabel)}
            </span>
            <h2 id="promo-title" className="font-display text-[1.7rem] leading-tight [overflow-wrap:anywhere] sm:text-3xl md:text-5xl" dir={lang === "ar" ? "rtl" : "ltr"}>
              {t(T.promoTitle).slice(0, t(T.promoTitle).lastIndexOf("_") + 1)}
              <br />
              {t(T.promoTitle).slice(t(T.promoTitle).lastIndexOf("_") + 1)}
            </h2>
            <p className="max-w-md opacity-85">{t(T.promoText)}</p>
            <Button asChild className="w-fit rounded-full bg-pink text-pink-foreground hover:bg-pink/90">
              <a href="#visit"><IceCreamCone className="h-4 w-4" /> {t(T.promoCta)}</a>
            </Button>
          </div>
          <div className="promo-picture relative min-h-64 overflow-hidden md:min-h-80">
            <img
              src={promoAsset.url}
              alt={t(T.promoAlt)}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[center_70%] transition duration-1000 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map(({ icon: Icon, t: title, d }, k) => (
            <div
              key={title.en}
              className="reveal"
              style={{ transitionDelay: `${k * 120}ms` }}
            >
              <div data-tone={tileColors[k]} className="feature-card group h-full rounded-3xl border border-border bg-card p-8">
              <Icon
                className={`h-10 w-10 transition duration-500 group-hover:rotate-12 group-hover:scale-110 ${["text-primary", "text-pink", "text-sun"][k]}`}
              />
              <h3 className="mt-6 font-display text-2xl">{t(title)}</h3>
              <p className="mt-2 text-muted-foreground">{t(d)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="menu" className="page-section bg-card px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="reveal text-center font-display text-4xl text-primary md:text-5xl">
            {t(T.menu)}
          </h2>
          <nav
            ref={categoryRef}
            aria-label={lang === "en" ? "Menu categories" : "أقسام المنيو"}
            className="category-navigation sticky z-30 -mx-5 mt-8 flex items-center gap-2 overflow-x-auto border-b border-border bg-card/95 px-5 py-3 backdrop-blur"
          >
            {menu.map((s, k) => (
              <Button
                asChild
                variant="outline"
                key={s.title.en}
                className={`category-tab shrink-0 rounded-full px-4 ${activeCategories.includes(k) && activeSection === "menu" ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "bg-transparent hover:border-primary hover:bg-primary/10 hover:text-primary"}`}
              >
                <a
                  data-cat={k}
                  href={`#sec-${k}`}
                  aria-current={
                    activeCategories.includes(k) && activeSection === "menu"
                      ? "location"
                      : undefined
                  }
                >
                  {t(s.title)}
                </a>
              </Button>
            ))}
          </nav>
          <div className="menu-columns mt-8 grid items-start gap-8 md:grid-cols-2">
            {desktopColumns.map((indices, column) => (
              <div key={column} className="menu-column space-y-8">
                {indices.map((k) => {
                  const s = menu[k];
                  if (!s) return null;
                  return (
                    <div
                      key={s.title.en}
                      id={`sec-${k}`}
                      className="menu-category reveal rounded-3xl border border-border bg-background p-6 transition duration-500 hover:shadow-soft"
                    >
                      <h3 className="rounded-full bg-primary px-5 py-2 text-center font-bold tracking-wide text-primary-foreground">
                        {t(s.title)}
                      </h3>
                      {s.note && (
                        <p className="mt-3 text-center text-sm text-muted-foreground">
                          {t(s.note)}
                        </p>
                      )}
                      <div className="mt-4 space-y-5">
                        {s.groups.map((g, gi) => (
                          <div key={gi} className="border-s-2 border-pink/40 ps-4">
                            <div className="mb-2 flex flex-wrap gap-2">
                              {g.prices.map(([sz, p]) => (
                                <span
                                  key={sz}
                                  className="rounded-full bg-sun/30 px-3 py-1 text-xs font-bold text-foreground"
                                >
                                  {sizes[sz][lang] && `${sizes[sz][lang]} · `}
                                  {p} {t(T.sar)}
                                </span>
                              ))}
                            </div>
                            <ul className="space-y-2">
                              {g.items.map((it) => (
                                <li key={it.name.en} className="group">
                                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                                    <span className="font-bold transition group-hover:text-accent">
                                      {t(it.name)}
                                    </span>
                                    {it.kcal && (
                                      <span className="text-xs text-muted-foreground" dir="ltr">
                                        {it.kcal.replace(
                                          "per bottle",
                                          lang === "ar" ? "للعبوة" : "per bottle",
                                        )}{" "}
                                        {t(T.kcal)}
                                      </span>
                                    )}
                                  </div>
                                  {it.desc && (
                                    <p className="text-sm text-accent/80">{t(it.desc)}</p>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-xs text-muted-foreground">{t(T.note)}</p>
        </div>
      </section>

        <nav
          aria-label={t(T.menuShortcuts)}
          aria-hidden={activeSection !== "menu"}
          inert={activeSection !== "menu"}
          data-visible={activeSection === "menu"}
          className="menu-shortcuts fixed bottom-5 left-1/2 z-50 -translate-x-1/2"
        >
          <div className="flex max-w-[calc(100vw-24px)] items-center gap-1 rounded-full border border-border bg-background/95 p-1.5 shadow-soft backdrop-blur-md">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full px-3 text-xs hover:bg-primary/10 hover:text-primary sm:px-4 sm:text-sm"
            >
              <a href="#visit">
                <ArrowDown /> {t(T.skipMenu)}
              </a>
            </Button>
            <span aria-hidden="true" className="h-5 w-px bg-border" />
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full px-3 text-xs hover:bg-primary/10 hover:text-primary sm:px-4 sm:text-sm"
            >
              <a href="#home">
                <ArrowUp /> {t(T.backTop)}
              </a>
            </Button>
          </div>
        </nav>

      <section id="visit" className="page-section bg-secondary px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div className="reveal min-w-0">
            <h2 className="font-display text-4xl text-primary md:text-5xl">{t(T.come)}</h2>
            <ul className="mt-8 space-y-4 text-lg">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" /> {t(T.address)}
              </li>
              <li className="flex gap-3">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />{" "}
                <a href={`tel:${PHONE}`} dir="ltr" className="hover:text-accent">
                  {PHONE}
                </a>
              </li>
            </ul>
            <div className="mt-6 rounded-2xl border border-sun/50 bg-sun/20 p-5">
              <p className="mb-3 flex items-center gap-2 font-bold">
                <Clock className="h-5 w-5 text-accent" /> {t(T.hours)}
              </p>
              <ul className="space-y-1 text-sm">
                {compactHours.map((h) => (
                  <li key={h.day.en} className="flex justify-between gap-4">
                    <span>{t(h.day)}</span>
                    <span className="text-muted-foreground">{t(h.time)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="col-span-2 w-full rounded-full border-pink/40 bg-pink/20 hover:bg-pink/30"
              >
                <a href={INSTAGRAM} target="_blank" rel="noreferrer">
                  <Instagram /> @guvella.sa
                </a>
              </Button>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full bg-primary px-3 py-3 text-center text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-soft sm:px-5 sm:text-base"
              >
                <Navigation className="h-4 w-4 shrink-0" /> <span>{t(T.open)}</span>
              </a>
              <a
                href={`tel:${PHONE}`}
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full bg-sun px-3 py-3 text-center text-sm font-bold text-sun-foreground transition hover:-translate-y-0.5 hover:shadow-soft sm:px-5 sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0" /> {t(T.call)}
              </a>
            </div>
          </div>
          <div
            className="reveal overflow-hidden rounded-3xl border border-border shadow-soft"
            style={{ transitionDelay: "150ms" }}
          >
            <iframe
              title="Guvella location"
              src={EMBED}
              className="h-80 w-full md:h-full md:min-h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer className="site-footer relative overflow-hidden border-t border-border bg-background px-5 pb-6 pt-12">
        <div aria-hidden="true" className="absolute -end-16 -top-16 h-52 w-52 rounded-full bg-sun/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl">
          <div className="reveal flex flex-col items-center justify-between gap-8 pb-10 text-center sm:flex-row sm:text-start">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <a href="#home" className="footer-logo shrink-0 rounded-full" aria-label={t(T.home)}>
                <img src={logoAsset.url} alt={t(T.logo)} loading="lazy" width={144} height={144} className="h-28 w-28 rounded-full border border-border object-contain sm:h-36 sm:w-36" />
              </a>
              <div>
                <p className="flex flex-wrap items-center justify-center gap-3 text-primary sm:justify-start"><BrandTiles /><span className="font-sans text-xl">جوفيلا</span></p>
                <p className="mt-2 text-muted-foreground">{t(T.tagline)}</p>
                <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 text-sm text-primary transition hover:text-secondary-foreground hover:underline sm:justify-start"><MapPin className="h-4 w-4" />{t(T.location)}</a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-5 sm:items-end">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="footer-social inline-flex items-center gap-2 rounded-full border border-pink/40 bg-secondary px-5 py-3 font-bold text-secondary-foreground"><Instagram className="h-4 w-4" /><span dir="ltr">@guvella.sa</span></a>
              <nav aria-label={lang === "en" ? "Footer navigation" : "روابط التذييل"} className="flex gap-6 text-sm font-bold">
                <a href="#home" className="section-link py-2">{t(T.home)}</a>
                <a href="#menu" className="section-link py-2">{t(T.menu)}</a>
                <a href="#visit" className="section-link py-2">{t(T.visit)}</a>
              </nav>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:justify-between">
            <p>© Guvella · جوفيلا</p>
            <p className="flex items-center gap-3"><span aria-hidden="true" className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /><span className="h-2 w-2 rounded-full bg-pink" /><span className="h-2 w-2 rounded-full bg-sun" /></span>{t(T.fresh)}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
