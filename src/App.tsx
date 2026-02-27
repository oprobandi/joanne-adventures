import { useState, useEffect, useRef, useCallback } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
  Globe,
  Youtube,
  Instagram,
  Twitter,
  Facebook,
  Menu,
  X,
  Clock,
  Eye,
  Star,
  Users,
  Video,
  ArrowRight,
  Mail,
  Phone,
  Compass,
  Mountain,
  ChevronDown,
  Heart,
  Send,
  Check,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Slide {
  id: number;
  image: string;
  headline: string;
  subtext: string;
  cta: string;
  location: string;
  season: string;
}

interface Vlog {
  id: number;
  title: string;
  region: string;
  image: string;
  duration: string;
  views: string;
  continent: string;
  color: string;
}

interface Testimonial {
  id: number;
  name: string;
  country: string;
  flag: string;
  quote: string;
  avatar: string;
}

interface MembershipTier {
  icon: string;
  name: string;
  price: string;
  perks: string[];
  highlight: boolean;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SLIDES: Slide[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1920&q=90",
    headline: "Where the Wild Things Roam",
    subtext: "East Africa · Kenya & Tanzania",
    cta: "Watch Episode",
    location: "Maasai Mara, Kenya",
    season: "Season 3",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1920&q=90",
    headline: "Ancient Worlds, Timeless Wonder",
    subtext: "Southeast Asia · Cambodia & Vietnam",
    cta: "Explore Series",
    location: "Angkor Wat, Cambodia",
    season: "Season 2",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=1920&q=90",
    headline: "At the Edge of the Earth",
    subtext: "South America · Argentina & Chile",
    cta: "Start Watching",
    location: "Torres del Paine, Patagonia",
    season: "Season 4",
  },
];

const VLOGS: Vlog[] = [
  {
    id: 1,
    title: "Sunrise Over Santorini",
    region: "Greece",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
    duration: "18:42",
    views: "1.2M",
    continent: "Europe",
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Lost in the Amazon",
    region: "Brazil",
    image:
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=600&q=80",
    duration: "24:15",
    views: "980K",
    continent: "S. America",
    color: "bg-green-600",
  },
  {
    id: 3,
    title: "Temples of Kyoto",
    region: "Japan",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
    duration: "21:08",
    views: "1.5M",
    continent: "Asia",
    color: "bg-red-500",
  },
  {
    id: 4,
    title: "Sahara Under Stars",
    region: "Morocco",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&q=80",
    duration: "19:33",
    views: "876K",
    continent: "Africa",
    color: "bg-amber-500",
  },
  {
    id: 5,
    title: "Norwegian Fjords",
    region: "Norway",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80",
    duration: "22:57",
    views: "1.1M",
    continent: "Europe",
    color: "bg-blue-500",
  },
  {
    id: 6,
    title: "Maldives Overwater",
    region: "Maldives",
    image:
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=600&q=80",
    duration: "16:44",
    views: "2.0M",
    continent: "Oceania",
    color: "bg-teal-500",
  },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Amara Osei",
    country: "Ghana",
    flag: "🇬🇭",
    quote:
      "Joanne's vlogs inspired me to finally book my trip to Japan. She makes every destination feel accessible and magical.",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&q=80",
  },
  {
    id: 2,
    name: "Luca Ferretti",
    country: "Italy",
    flag: "🇮🇹",
    quote:
      "The production quality is unmatched. It's not just travel content — it's filmmaking at its finest.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&q=80",
  },
  {
    id: 3,
    name: "Priya Nair",
    country: "India",
    flag: "🇮🇳",
    quote:
      "I've been a Pioneer member for a year. The 1:1 travel consulting session alone was worth every penny.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80",
  },
  {
    id: 4,
    name: "Carlos Mendez",
    country: "Mexico",
    flag: "🇲🇽",
    quote:
      "Joanne captures the soul of every place she visits. Her Patagonia series had me in tears — breathtaking.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&q=80",
  },
];

const TIERS: MembershipTier[] = [
  {
    icon: "🥉",
    name: "Explorer",
    price: "$5",
    perks: [
      "Early access to new vlogs",
      "Monthly newsletter",
      "Explorer community badge",
    ],
    highlight: false,
  },
  {
    icon: "🥈",
    name: "Adventurer",
    price: "$15",
    perks: [
      "Everything in Explorer",
      "Exclusive behind-the-scenes content",
      "Monthly Q&A with Joanne",
      "Discount on gear picks",
    ],
    highlight: true,
  },
  {
    icon: "🥇",
    name: "Pioneer",
    price: "$35",
    perks: [
      "Everything in Adventurer",
      "1:1 travel consulting session",
      "Trip planning templates",
      "Pioneer-only Discord channel",
    ],
    highlight: false,
  },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Vlogs", href: "#vlogs" },
  { label: "Destinations", href: "#destinations" },
  { label: "Blog", href: "#blog" },
  { label: "About", href: "#about" },
  { label: "Gear & Picks", href: "#gear" },
  { label: "Support", href: "#support" },
  { label: "Contact", href: "#contact" },
];

const STATS = [
  { icon: Globe, value: "120+", label: "Countries Explored" },
  { icon: Video, value: "400+", label: "Episodes Published" },
  { icon: Users, value: "2.8M+", label: "Global Subscribers" },
  { icon: Star, value: "5-Star", label: "Rated Experiences" },
];

// ─── Utility ──────────────────────────────────────────────────────────────────

const useScrolled = (threshold = 60) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return scrolled;
};

const useCountUp = (target: number, duration = 2000, start = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
};

// ─── Subcomponents ────────────────────────────────────────────────────────────

const GrainOverlay = () => (
  <div
    className="pointer-events-none fixed inset-0 z-50 opacity-[0.035]"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
      backgroundRepeat: "repeat",
      backgroundSize: "128px 128px",
    }}
  />
);

const WhatsAppWidget = () => (
  <a
    href="https://wa.me/254799644100"
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-7 right-7 z-50 flex items-center gap-2.5 rounded-full px-5 py-3.5 text-white text-sm font-semibold shadow-2xl transition-all duration-300 hover:scale-105 group"
    style={{
      background: "#25D366",
      boxShadow: "0 4px 24px rgba(37,211,102,0.45)",
      animation: "slideInRight 0.5s ease 1.5s both",
    }}
    aria-label="Contact Developer on WhatsApp"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5 shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.532 5.859L.057 23.625c-.078.301.195.574.496.496l5.818-1.467A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.79 9.79 0 01-5.031-1.388l-.36-.214-3.733.941.962-3.651-.235-.376A9.795 9.795 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182c5.43 0 9.818 4.388 9.818 9.818 0 5.43-4.388 9.818-9.818 9.818z" />
    </svg>
    <span className="hidden sm:inline">Contact Developer</span>
    <div
      className="absolute inset-0 rounded-full"
      style={{ animation: "pulseRing 2.5s ease-out infinite" }}
    />
  </a>
);

// ─── Navbar ───────────────────────────────────────────────────────────────────

const Navbar = () => {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(13,12,10,0.96)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(200,132,58,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(200,132,58,0.2)", border: "1.5px solid rgba(200,132,58,0.5)" }}
          >
            <Compass className="w-5 h-5" style={{ color: "#c8843a" }} />
          </div>
          <div className="leading-none">
            <div
              className="text-xl font-bold tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
            >
              JOANNE
            </div>
            <div
              className="text-[9px] tracking-[0.3em] uppercase"
              style={{ color: "#c8843a" }}
            >
              Adventures
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-wide transition-all duration-200 hover:opacity-100"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#9a9080",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "#c8843a")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "#9a9080")
              }
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href="#support"
            className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: "#c8843a",
              color: "#f5f0e8",
              fontFamily: "'DM Sans', sans-serif",
              boxShadow: "0 4px 20px rgba(200,132,58,0.35)",
            }}
          >
            Subscribe Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2"
          onClick={() => setOpen(!open)}
          style={{ color: "#f5f0e8" }}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden border-t px-6 py-6 flex flex-col gap-5"
          style={{
            background: "rgba(13,12,10,0.98)",
            borderColor: "rgba(200,132,58,0.2)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "#f5f0e8" }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#support"
            className="mt-2 px-5 py-3 rounded-full text-sm font-semibold text-center"
            style={{ background: "#c8843a", color: "#f5f0e8" }}
          >
            Subscribe Now
          </a>
        </div>
      )}
    </nav>
  );
};

// ─── Hero Carousel ────────────────────────────────────────────────────────────

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [transitioning, setTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (idx: number, pause = true) => {
      if (transitioning) return;
      setTransitioning(true);
      setTimeout(() => {
        setCurrent((idx + SLIDES.length) % SLIDES.length);
        setTransitioning(false);
      }, 220);
      if (pause) setPlaying(false);
    },
    [transitioning]
  );

  const next = useCallback(
    (pause = false) => goTo(current + 1, pause),
    [current, goTo]
  );
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => next(false), 4500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [playing, next]);

  const slide = SLIDES[current];

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {SLIDES.map((s, i) => (
        <div
          key={s.id}
          className="absolute inset-0 w-full h-full"
          style={{
            opacity: i === current ? (transitioning ? 0 : 1) : 0,
            transition: "opacity 450ms ease-in-out",
            zIndex: i === current ? 1 : 0,
          }}
        >
          <img
            src={s.image}
            alt={s.headline}
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
        </div>
      ))}

      {/* Bottom gradient — text readability only, no color tint */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(13,12,10,0.82) 0%, rgba(13,12,10,0.3) 40%, transparent 70%)",
        }}
      />

      {/* Location badge */}
      <div className="absolute top-28 left-8 z-20">
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
          style={{
            background: "rgba(13,12,10,0.55)",
            border: "1px solid rgba(200,132,58,0.4)",
            color: "#f5f0e8",
            fontFamily: "'DM Sans', sans-serif",
            animation: "fadeDown 0.5s ease both",
          }}
        >
          <MapPin className="w-4 h-4" style={{ color: "#c8843a" }} />
          {slide.location}
        </div>
      </div>

      {/* Pause / Play */}
      <button
        onClick={() => setPlaying(!playing)}
        className="absolute top-28 right-8 z-20 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-110"
        style={{
          background: "rgba(13,12,10,0.55)",
          border: "1px solid rgba(245,240,232,0.2)",
          color: "#f5f0e8",
        }}
        aria-label={playing ? "Pause slideshow" : "Play slideshow"}
      >
        {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>

      {/* Text Content */}
      <div
        className="absolute bottom-24 left-8 right-8 z-20 max-w-3xl"
        style={{ animation: "fadeUp 0.6s ease both" }}
        key={current}
      >
        <p
          className="text-xs tracking-[0.3em] uppercase mb-3"
          style={{
            color: "#c8843a",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          {slide.season} · {slide.subtext}
        </p>
        <h1
          className="text-5xl md:text-7xl font-bold leading-none mb-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#f5f0e8",
            textShadow: "0 4px 40px rgba(0,0,0,0.5)",
          }}
        >
          {slide.headline}
        </h1>
        <a
          href="#vlogs"
          className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105 hover:gap-4"
          style={{
            background: "#c8843a",
            color: "#f5f0e8",
            fontFamily: "'DM Sans', sans-serif",
            boxShadow: "0 6px 30px rgba(200,132,58,0.4)",
          }}
        >
          {slide.cta}
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={prev}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-110"
        style={{
          background: "rgba(13,12,10,0.5)",
          border: "1px solid rgba(245,240,232,0.2)",
          color: "#f5f0e8",
        }}
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 hover:scale-110"
        style={{
          background: "rgba(13,12,10,0.5)",
          border: "1px solid rgba(245,240,232,0.2)",
          color: "#f5f0e8",
        }}
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === current ? "28px" : "8px",
              height: "8px",
              background:
                i === current ? "#c8843a" : "rgba(245,240,232,0.4)",
            }}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 z-20 flex flex-col items-center gap-1.5">
        <span
          className="text-[10px] tracking-[0.2em] uppercase rotate-90 origin-center"
          style={{ color: "rgba(245,240,232,0.4)", fontFamily: "'DM Sans', sans-serif" }}
        >
          Scroll
        </span>
        <ChevronDown
          className="w-4 h-4 animate-bounce"
          style={{ color: "rgba(245,240,232,0.4)" }}
        />
      </div>
    </section>
  );
};

// ─── Stats Bar ────────────────────────────────────────────────────────────────

const StatsBar = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="py-12"
      style={{ background: "#1a1814", borderTop: "1px solid rgba(200,132,58,0.2)", borderBottom: "1px solid rgba(200,132,58,0.2)" }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map(({ icon: Icon, value, label }, i) => (
          <div
            key={label}
            className="flex flex-col items-center text-center gap-3"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.6s ease ${i * 0.1}s`,
            }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ background: "rgba(200,132,58,0.15)", border: "1px solid rgba(200,132,58,0.3)" }}
            >
              <Icon className="w-5 h-5" style={{ color: "#c8843a" }} />
            </div>
            <div
              className="text-3xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
            >
              {value}
            </div>
            <div
              className="text-xs tracking-wide uppercase"
              style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Vlogs Grid ───────────────────────────────────────────────────────────────

const VlogsGrid = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="vlogs" className="py-24 px-6" style={{ background: "#0d0c0a" }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3"
              style={{ color: "#c8843a", fontFamily: "'DM Sans', sans-serif" }}
            >
              Fresh From the Field
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
            >
              Latest Adventures
            </h2>
          </div>
          <a
            href="#vlogs"
            className="inline-flex items-center gap-2 text-sm font-medium transition-all duration-200 hover:gap-3"
            style={{ color: "#c8843a", fontFamily: "'DM Sans', sans-serif" }}
          >
            View all episodes <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {VLOGS.map((vlog, i) => (
            <div
              key={vlog.id}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: "#1a1814",
                opacity: visible ? 1 : 0,
                transform: visible
                  ? hoveredId === vlog.id
                    ? "translateY(-8px)"
                    : "translateY(0)"
                  : "translateY(30px)",
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.3s ease`,
                boxShadow:
                  hoveredId === vlog.id
                    ? "0 20px 60px rgba(200,132,58,0.2)"
                    : "0 4px 20px rgba(0,0,0,0.3)",
              }}
              onMouseEnter={() => setHoveredId(vlog.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={vlog.image}
                  alt={vlog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Play overlay */}
                <div
                  className="absolute inset-0 flex items-center justify-center transition-all duration-300"
                  style={{
                    background: "rgba(13,12,10,0.45)",
                    opacity: hoveredId === vlog.id ? 1 : 0,
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm"
                    style={{ background: "rgba(200,132,58,0.9)" }}
                  >
                    <Play className="w-5 h-5 text-white ml-0.5" />
                  </div>
                </div>
                {/* Duration */}
                <div
                  className="absolute bottom-3 right-3 px-2.5 py-1 rounded text-xs font-medium"
                  style={{
                    background: "rgba(13,12,10,0.8)",
                    color: "#f5f0e8",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {vlog.duration}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-center justify-between mb-2.5">
                  <span
                    className={`${vlog.color} text-white text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider`}
                  >
                    {vlog.continent}
                  </span>
                  <span
                    className="flex items-center gap-1 text-xs"
                    style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    {vlog.views} views
                  </span>
                </div>
                <h3
                  className="text-lg font-bold mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
                >
                  {vlog.title}
                </h3>
                <p
                  className="text-sm flex items-center gap-1"
                  style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {vlog.region}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── Meet Joanne ──────────────────────────────────────────────────────────────

const MeetJoanne = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-6"
      style={{
        background: "#1a1814",
        clipPath: "polygon(0 3%, 100% 0, 100% 97%, 0 100%)",
        paddingTop: "8rem",
        paddingBottom: "8rem",
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div
          className="relative"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-40px)",
            transition: "all 0.8s ease",
          }}
        >
          <div
            className="rounded-2xl overflow-hidden aspect-[4/5]"
            style={{ border: "1px solid rgba(200,132,58,0.2)" }}
          >
            <img
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80"
              alt="Joanne"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          {/* Floating badge */}
          <div
            className="absolute -bottom-6 -right-6 px-6 py-4 rounded-2xl"
            style={{
              background: "#c8843a",
              boxShadow: "0 10px 40px rgba(200,132,58,0.3)",
            }}
          >
            <div
              className="text-2xl font-bold text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              8+ Years
            </div>
            <div
              className="text-xs text-white/80 uppercase tracking-widest"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              of Adventure
            </div>
          </div>
        </div>

        {/* Text */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(40px)",
            transition: "all 0.8s ease 0.2s",
          }}
        >
          <p
            className="text-xs tracking-[0.3em] uppercase mb-4"
            style={{ color: "#c8843a", fontFamily: "'DM Sans', sans-serif" }}
          >
            The Story Behind the Lens
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold leading-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
          >
            Hi, I'm Joanne — <br />
            <em style={{ color: "#c8843a" }}>a storyteller</em> with a camera.
          </h2>
          <p
            className="text-base leading-relaxed mb-6"
            style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
          >
            What started as solo backpacking through Southeast Asia turned into a
            mission: to show the world's beauty, one vlog at a time. From luxury
            resorts to remote villages, I capture it all — raw, real, and unfiltered.
          </p>
          <p
            className="text-base leading-relaxed mb-8"
            style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
          >
            My passport has 120+ country stamps. My hard drives have 400+ episodes.
            And my heart has stories that no algorithm could ever contain.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: "#c8843a",
                color: "#f5f0e8",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Read My Full Story <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
              style={{
                border: "1px solid rgba(200,132,58,0.4)",
                color: "#f5f0e8",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <Youtube className="w-4 h-4" style={{ color: "#c8843a" }} />
              Watch on YouTube
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Testimonials ─────────────────────────────────────────────────────────────

const Testimonials = () => (
  <section className="py-24 px-6 overflow-hidden" style={{ background: "#0d0c0a" }}>
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p
          className="text-xs tracking-[0.3em] uppercase mb-3"
          style={{ color: "#c8843a", fontFamily: "'DM Sans', sans-serif" }}
        >
          Fan Love
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold"
          style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
        >
          From Around the Globe
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.id}
            className="p-6 rounded-2xl flex flex-col gap-4"
            style={{
              background: "#1a1814",
              border: "1px solid rgba(200,132,58,0.12)",
              animationDelay: `${i * 0.1}s`,
            }}
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, si) => (
                <Star key={si} className="w-3.5 h-3.5 fill-current" style={{ color: "#e8c87a" }} />
              ))}
            </div>
            <p
              className="text-sm leading-relaxed italic flex-1"
              style={{
                color: "#9a9080",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1rem",
              }}
            >
              "{t.quote}"
            </p>
            <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "rgba(200,132,58,0.15)" }}>
              <img
                src={t.avatar}
                alt={t.name}
                className="w-9 h-9 rounded-full object-cover"
                loading="lazy"
              />
              <div>
                <div
                  className="text-sm font-semibold"
                  style={{ color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.name}
                </div>
                <div
                  className="text-xs"
                  style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
                >
                  {t.flag} {t.country}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Support / Membership ─────────────────────────────────────────────────────

const SupportSection = () => (
  <section
    id="support"
    className="py-24 px-6"
    style={{
      background: "#1a1814",
      clipPath: "polygon(0 3%, 100% 0, 100% 97%, 0 100%)",
      paddingTop: "8rem",
      paddingBottom: "8rem",
    }}
  >
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p
          className="text-xs tracking-[0.3em] uppercase mb-3"
          style={{ color: "#c8843a", fontFamily: "'DM Sans', sans-serif" }}
        >
          Support the Journey
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
        >
          Fuel the Adventure
        </h2>
        <p
          className="text-base max-w-xl mx-auto"
          style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
        >
          Choose a membership tier and help Joanne keep exploring, creating, and inspiring.
        </p>
      </div>

      {/* Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className="relative p-8 rounded-2xl flex flex-col gap-6 transition-all duration-300 hover:-translate-y-2"
            style={{
              background: tier.highlight ? "#c8843a" : "#0d0c0a",
              border: tier.highlight
                ? "none"
                : "1px solid rgba(200,132,58,0.2)",
              boxShadow: tier.highlight
                ? "0 20px 60px rgba(200,132,58,0.3)"
                : "none",
            }}
          >
            {tier.highlight && (
              <div
                className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest"
                style={{
                  background: "#e8c87a",
                  color: "#0d0c0a",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Most Popular
              </div>
            )}
            <div className="text-4xl">{tier.icon}</div>
            <div>
              <div
                className="text-xl font-bold mb-1"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: tier.highlight ? "#0d0c0a" : "#f5f0e8",
                }}
              >
                {tier.name}
              </div>
              <div
                className="text-3xl font-bold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: tier.highlight ? "#0d0c0a" : "#c8843a",
                }}
              >
                {tier.price}
                <span
                  className="text-sm font-normal ml-1"
                  style={{ color: tier.highlight ? "rgba(13,12,10,0.6)" : "#9a9080" }}
                >
                  / month
                </span>
              </div>
            </div>
            <ul className="flex flex-col gap-3 flex-1">
              {tier.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{
                      color: tier.highlight ? "#0d0c0a" : "#4a7c59",
                    }}
                  />
                  <span
                    style={{
                      color: tier.highlight ? "rgba(13,12,10,0.8)" : "#9a9080",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {perk}
                  </span>
                </li>
              ))}
            </ul>
            <button
              className="w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: tier.highlight ? "#0d0c0a" : "#c8843a",
                color: "#f5f0e8",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Support Now
            </button>
          </div>
        ))}
      </div>

      {/* Payment Icons */}
      <div className="text-center">
        <p
          className="text-xs uppercase tracking-widest mb-6"
          style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
        >
          Secure payments powered by
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 mb-4">
          {/* PayPal */}
          <div
            className="flex items-center gap-2 px-5 py-3 rounded-xl"
            style={{ background: "#0d0c0a", border: "1px solid rgba(200,132,58,0.15)" }}
          >
            <svg viewBox="0 0 100 32" className="h-6 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="24" fontFamily="Arial" fontWeight="bold" fontSize="22" fill="#009cde">Pay</text>
              <text x="33" y="24" fontFamily="Arial" fontWeight="bold" fontSize="22" fill="#012169">Pal</text>
            </svg>
          </div>
          {/* Stripe */}
          <div
            className="flex items-center gap-2 px-5 py-3 rounded-xl"
            style={{ background: "#0d0c0a", border: "1px solid rgba(200,132,58,0.15)" }}
          >
            <svg viewBox="0 0 60 26" className="h-6 w-auto" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="20" fontFamily="Arial" fontWeight="bold" fontSize="18" fill="#635bff">stripe</text>
            </svg>
          </div>
          {/* Visa */}
          <div
            className="flex items-center px-5 py-3 rounded-xl"
            style={{ background: "#0d0c0a", border: "1px solid rgba(200,132,58,0.15)" }}
          >
            <span className="font-black text-lg italic" style={{ color: "#1a1f71", letterSpacing: "-1px", fontFamily: "serif" }}>
              <span style={{ color: "#1a1f71" }}>VISA</span>
            </span>
          </div>
          {/* Mastercard */}
          <div
            className="flex items-center gap-1 px-5 py-3 rounded-xl"
            style={{ background: "#0d0c0a", border: "1px solid rgba(200,132,58,0.15)" }}
          >
            <div className="w-5 h-5 rounded-full bg-red-500 opacity-90" />
            <div className="w-5 h-5 rounded-full bg-yellow-400 opacity-90 -ml-2" />
          </div>
        </div>
        <p
          className="text-xs"
          style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
        >
          256-bit SSL encrypted · Cancel anytime · No hidden fees
        </p>
      </div>
    </div>
  </section>
);

// ─── Newsletter ───────────────────────────────────────────────────────────────

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email) setSubmitted(true);
  };

  return (
    <section
      className="py-24 px-6 relative overflow-hidden"
      style={{ background: "#0d0c0a" }}
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(200,132,58,0.08) 0%, transparent 70%)",
        }}
      />
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <p
          className="text-xs tracking-[0.3em] uppercase mb-4"
          style={{ color: "#c8843a", fontFamily: "'DM Sans', sans-serif" }}
        >
          Stay in the Loop
        </p>
        <h2
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
        >
          Never Miss an Adventure
        </h2>
        <p
          className="text-base mb-10"
          style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
        >
          Join 2.8 million explorers. Get weekly vlogs, destination guides, and
          travel tips — straight to your inbox.
        </p>
        {submitted ? (
          <div
            className="flex items-center justify-center gap-3 py-4 px-8 rounded-full mx-auto w-fit"
            style={{ background: "rgba(74,124,89,0.2)", border: "1px solid rgba(74,124,89,0.5)" }}
          >
            <Check className="w-5 h-5" style={{ color: "#4a7c59" }} />
            <span style={{ color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}>
              You're in! Welcome to the adventure. 🌍
            </span>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: "#9a9080" }}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full pl-11 pr-4 py-4 rounded-full text-sm outline-none transition-all duration-200"
                style={{
                  background: "#1a1814",
                  border: "1px solid rgba(200,132,58,0.25)",
                  color: "#f5f0e8",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "rgba(200,132,58,0.6)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(200,132,58,0.25)")
                }
              />
            </div>
            <button
              onClick={handleSubmit}
              className="px-7 py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 shrink-0"
              style={{
                background: "#c8843a",
                color: "#f5f0e8",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 4px 20px rgba(200,132,58,0.35)",
              }}
            >
              Subscribe Free <Send className="w-4 h-4" />
            </button>
          </div>
        )}
        <p
          className="mt-4 text-xs"
          style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
        >
          No spam, ever. Unsubscribe with one click.
        </p>
      </div>
    </section>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────

const Footer = () => (
  <footer
    className="pt-20 pb-8 px-6"
    style={{ background: "#0a0907", borderTop: "1px solid rgba(200,132,58,0.15)" }}
  >
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
      {/* Col 1 — Brand */}
      <div>
        <div className="flex items-center gap-3 mb-5">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "rgba(200,132,58,0.2)", border: "1.5px solid rgba(200,132,58,0.5)" }}
          >
            <Compass className="w-5 h-5" style={{ color: "#c8843a" }} />
          </div>
          <div>
            <div
              className="text-lg font-bold"
              style={{ fontFamily: "'Playfair Display', serif", color: "#f5f0e8" }}
            >
              JOANNE
            </div>
            <div
              className="text-[8px] tracking-[0.3em] uppercase"
              style={{ color: "#c8843a" }}
            >
              Adventures
            </div>
          </div>
        </div>
        <p
          className="text-sm leading-relaxed mb-6"
          style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
        >
          The World Through Joanne's Lens. Documenting breathtaking journeys, one vlog at a time.
        </p>
        <div className="flex items-center gap-3">
          {[
            { Icon: Youtube, href: "#" },
            { Icon: Instagram, href: "#" },
            { Icon: Twitter, href: "#" },
            { Icon: Facebook, href: "#" },
          ].map(({ Icon, href }, i) => (
            <a
              key={i}
              href={href}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{
                background: "rgba(200,132,58,0.12)",
                border: "1px solid rgba(200,132,58,0.25)",
                color: "#9a9080",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#c8843a";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,132,58,0.6)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#9a9080";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,132,58,0.25)";
              }}
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      {/* Col 2 — Quick Links */}
      <div>
        <h4
          className="text-sm font-semibold uppercase tracking-widest mb-6"
          style={{ color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}
        >
          Quick Links
        </h4>
        <ul className="flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm transition-all duration-200"
                style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLElement).style.color = "#c8843a")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLElement).style.color = "#9a9080")
                }
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Col 3 — Top Destinations */}
      <div>
        <h4
          className="text-sm font-semibold uppercase tracking-widest mb-6"
          style={{ color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}
        >
          Top Destinations
        </h4>
        <ul className="flex flex-col gap-3">
          {["Kenya 🇰🇪", "Japan 🇯🇵", "Iceland 🇮🇸", "Peru 🇵🇪", "Greece 🇬🇷", "New Zealand 🇳🇿"].map(
            (dest) => (
              <li key={dest}>
                <a
                  href="#destinations"
                  className="text-sm transition-all duration-200"
                  style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color = "#c8843a")
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color = "#9a9080")
                  }
                >
                  {dest}
                </a>
              </li>
            )
          )}
        </ul>
      </div>

      {/* Col 4 — Contact */}
      <div>
        <h4
          className="text-sm font-semibold uppercase tracking-widest mb-6"
          style={{ color: "#f5f0e8", fontFamily: "'DM Sans', sans-serif" }}
        >
          Get in Touch
        </h4>
        <div className="flex flex-col gap-4 mb-6">
          <a
            href="mailto:hello@joanneadventures.com"
            className="flex items-center gap-3 text-sm transition-all duration-200"
            style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
          >
            <Mail className="w-4 h-4 shrink-0" style={{ color: "#c8843a" }} />
            hello@joanneadventures.com
          </a>
          <a
            href="https://wa.me/254799644100"
            className="flex items-center gap-3 text-sm"
            style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
          >
            <Phone className="w-4 h-4 shrink-0" style={{ color: "#c8843a" }} />
            +254 799 644 100
          </a>
          <div
            className="flex items-center gap-3 text-sm"
            style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
          >
            <Globe className="w-4 h-4 shrink-0" style={{ color: "#c8843a" }} />
            EAT – East Africa Time (UTC+3)
          </div>
        </div>
        {/* Payment icons */}
        <div className="flex items-center gap-2 flex-wrap">
          <div
            className="px-3 py-1.5 rounded text-xs font-bold"
            style={{ background: "#009cde", color: "white", fontFamily: "'DM Sans', sans-serif" }}
          >
            PayPal
          </div>
          <div
            className="px-3 py-1.5 rounded text-xs font-bold"
            style={{ background: "#635bff", color: "white", fontFamily: "'DM Sans', sans-serif" }}
          >
            stripe
          </div>
          <div
            className="px-3 py-1.5 rounded text-xs font-black italic"
            style={{ background: "#1a1f71", color: "white" }}
          >
            VISA
          </div>
        </div>
      </div>
    </div>

    {/* Bottom bar */}
    <div
      className="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
      style={{ borderColor: "rgba(200,132,58,0.12)" }}
    >
      <p
        className="text-xs"
        style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
      >
        © 2025 Joanne Adventures. All rights reserved.
      </p>
      <div className="flex items-center gap-6">
        {["Privacy Policy", "Terms of Use", "Cookie Policy"].map((item) => (
          <a
            key={item}
            href="#"
            className="text-xs transition-colors duration-200"
            style={{ color: "#9a9080", fontFamily: "'DM Sans', sans-serif" }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.color = "#c8843a")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.color = "#9a9080")
            }
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

// ─── Root Component ───────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <GrainOverlay />
      <Navbar />
      <main>
        <HeroCarousel />
        <StatsBar />
        <VlogsGrid />
        <MeetJoanne />
        <Testimonials />
        <SupportSection />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppWidget />
    </>
  );
}
