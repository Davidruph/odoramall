"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Globe2,
  LayoutDashboard,
  MessageCircle,
  Menu,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Truck,
  Users,
  X,
  MapPin,
  Heart,
  MessageSquare,
  TrendingUp,
  Clock3
} from "lucide-react";

import { AuthDialog } from "@/components/auth-dialog";

import logo from "./icon.png";
import heroImage from "./hero.png";

const rotatingWords = ["business", "products", "brand", "services", "store"];

const categories = [
  {
    name: "Fashion",
    icon: "✦",
    eyebrow: "STYLE & CULTURE",
    title: "New looks. Local brands.",
    description:
      "Discover clothing, footwear and accessories from businesses creating the styles people actually want to wear.",
    products: ["Ankara Edit", "Streetwear", "Accessories"],
    gradient: "from-fuchsia-500/25 via-purple-500/10 to-transparent"
  },
  {
    name: "Electronics",
    icon: "◈",
    eyebrow: "TECH & GADGETS",
    title: "Tech that fits your everyday.",
    description:
      "Find gadgets, devices and accessories from businesses you can discover, talk to and buy from with confidence.",
    products: ["Smartphones", "Audio", "Accessories"],
    gradient: "from-violet-500/25 via-indigo-500/10 to-transparent"
  },
  {
    name: "Beauty",
    icon: "✿",
    eyebrow: "BEAUTY & CARE",
    title: "Meet your next favourite brand.",
    description:
      "Explore skincare, haircare, makeup and personal-care products from businesses worth knowing.",
    products: ["Skincare", "Haircare", "Makeup"],
    gradient: "from-pink-500/25 via-fuchsia-500/10 to-transparent"
  },
  {
    name: "Food & Groceries",
    icon: "⌁",
    eyebrow: "FOOD & EVERYDAY",
    title: "Good things are closer than you think.",
    description:
      "Find food, groceries, treats and everyday essentials without having to search through endless messages.",
    products: ["Fresh Food", "Groceries", "Treats"],
    gradient: "from-amber-400/25 via-orange-400/10 to-transparent"
  },
  {
    name: "Home & Living",
    icon: "⌂",
    eyebrow: "HOME & LIVING",
    title: "Make your space feel like yours.",
    description:
      "Discover furniture, décor and everyday home essentials from businesses around the marketplace.",
    products: ["Decor", "Furniture", "Essentials"],
    gradient: "from-cyan-400/25 via-blue-500/10 to-transparent"
  },
  {
    name: "Services",
    icon: "◎",
    eyebrow: "PEOPLE & SERVICES",
    title: "Find people who can get it done.",
    description:
      "From creative professionals to useful local services, connect directly with the people behind the work.",
    products: ["Creative", "Professional", "Local"],
    gradient: "from-emerald-400/25 via-teal-500/10 to-transparent"
  }
];

const problems = [
  {
    number: "01",
    title: "Great businesses are hard to find.",
    copy: "Thousands of Nigerian businesses are building amazing products, but many customers only discover them through a WhatsApp status, Instagram post or a friend's recommendation.",
    icon: Search
  },
  {
    number: "02",
    title: "Selling is scattered everywhere.",
    copy: "A product on Instagram. A conversation on WhatsApp. Payment somewhere else. Orders in a notebook. Businesses shouldn't have to stitch five tools together just to make one sale.",
    icon: LayoutDashboard
  },
  {
    number: "03",
    title: "Trust still gets in the way.",
    copy: "Customers want to know who they're buying from, ask questions, see reviews and feel confident before handing over their money.",
    icon: ShieldCheck
  }
];

const platformFeatures = [
  {
    icon: Store,
    title: "A storefront that feels like yours",
    copy: "Give customers one clear place to discover your business, products, services and story."
  },
  {
    icon: ShieldCheck,
    title: "Trust built into the experience",
    copy: "Verified vendors, reviews and direct conversations help customers make better buying decisions."
  },
  {
    icon: CreditCard,
    title: "Payments without the runaround",
    copy: "Accept payments securely through the marketplace instead of sending customers through disconnected channels."
  },
  {
    icon: MessageCircle,
    title: "Real conversations",
    copy: "Answer questions, understand what customers need and turn conversations into sales."
  },
  {
    icon: Truck,
    title: "From order to doorstep",
    copy: "Keep delivery information connected to the order so customers know what's happening next."
  },
  {
    icon: Star,
    title: "Reviews that keep working",
    copy: "Every great customer experience can become social proof for the next person discovering your store."
  }
];

const shopperFlow = [
  {
    title: "Discover",
    copy: "Search products, categories and businesses beyond the people you already follow.",
    icon: Search
  },
  {
    title: "Connect",
    copy: "Ask questions directly and understand what you're buying before you commit.",
    icon: MessageCircle
  },
  {
    title: "Buy",
    copy: "Pay securely and keep your order details together instead of searching through chats.",
    icon: CreditCard
  },
  {
    title: "Delivered",
    copy: "Follow the journey from checkout to your doorstep.",
    icon: Truck
  }
];

const vendorSteps = [
  {
    number: "01",
    title: "Create your shop",
    copy: "Tell your story, add your business details and create a storefront customers can remember.",
    icon: Store
  },
  {
    number: "02",
    title: "Put your products on the shelf",
    copy: "Add products, services, prices, images and stock so customers know exactly what you offer.",
    icon: Package
  },
  {
    number: "03",
    title: "Get discovered",
    copy: "Become part of a marketplace where customers are already looking for something new.",
    icon: Search
  },
  {
    number: "04",
    title: "Turn attention into growth",
    copy: "Manage orders, customers, conversations and sales from one place.",
    icon: BarChart3
  }
];

const benefits = [
  "A trusted storefront for your business",
  "Reach customers beyond your immediate neighbourhood",
  "Manage products, orders and sales from one place",
  "Build credibility through reviews and verified business information"
];

const faqs = [
  {
    q: "How much does it cost to sell on ODORAMALL?",
    a: "ODORAMALL uses a simple monthly membership model. Your exact pricing is confirmed before your shop goes live, so there are no surprises."
  },
  {
    q: "How long does vendor verification take?",
    a: "Our team reviews applications to keep the marketplace trustworthy. Verification is normally completed within a few business days."
  },
  {
    q: "What can I sell on ODORAMALL?",
    a: "Physical products and services across categories such as fashion, electronics, beauty, food, home, professional services and more."
  },
  {
    q: "Do I need my own website?",
    a: "No. ODORAMALL gives you a storefront, product management and marketplace presence without requiring you to build a separate website first."
  },
  {
    q: "How does delivery work?",
    a: "The platform is being built to connect orders with delivery partners so vendors can provide reliable delivery without managing everything manually."
  },
  {
    q: "Can I earn without selling my own products?",
    a: "An affiliate program is planned for after the core marketplace launches, allowing people to earn commissions by referring buyers."
  }
];

function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function Reveal({
  children,
  className = "",
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "reveal-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b3db1]">
      {children}
    </p>
  );
}

function ArrowButton({
  children,
  onClick,
  light = false
}: {
  children: ReactNode;
  onClick?: () => void;
  light?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
        light
          ? "bg-white text-[#42105d] hover:bg-[#f4d8fc]"
          : "bg-[#69239a] text-white shadow-[0_15px_35px_rgba(105,35,154,.25)] hover:bg-[#542078]"
      }`}
    >
      {children}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </button>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState<"vendor" | "shopper" | null>(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [pastHero, setPastHero] = useState(false);
  const [activeCategory, setActiveCategory] = useState(0);
  const [flowStep, setFlowStep] = useState(0);
  const [tourOpen, setTourOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  const [marketCategory, setMarketCategory] = useState("All");

  const openDialog = (type: "vendor" | "shopper") => setDialog(type);

  useEffect(() => {
    const id = setInterval(
      () => setWordIndex((i) => (i + 1) % rotatingWords.length),
      2200
    );

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main
      id="top"
      className="min-h-screen overflow-hidden bg-[#fbf8fd] text-[#24142e]"
    >
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          font-family:
            "DM Sans",
            "Inter",
            system-ui,
            -apple-system,
            BlinkMacSystemFont,
            "Segoe UI",
            sans-serif;
        }

        @keyframes odFloat {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }

          50% {
            transform: translateY(-10px) rotate(0.5deg);
          }
        }

        @keyframes odBlob {
          0%,
          100% {
            transform: scale(1) translate3d(0, 0, 0);
          }

          50% {
            transform: scale(1.05) translate3d(8px, -6px, 0);
          }
        }

        @keyframes odWord {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }

          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes odPulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }

          50% {
            opacity: 0.45;
            transform: scale(0.85);
          }
        }

        @keyframes odShimmer {
          0% {
            transform: translateX(-140%);
          }

          100% {
            transform: translateX(140%);
          }
        }

        @keyframes odMarquee {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }

        .od-float {
          animation: odFloat 6s ease-in-out infinite;
        }

        .od-blob {
          animation: odBlob 8s ease-in-out infinite;
        }

        .od-word {
          animation: odWord 0.4s ease-out;
        }

        .od-pulse {
          animation: odPulse 2.2s ease-in-out infinite;
        }

        .od-shimmer {
          animation: odShimmer 3s ease-in-out infinite;
        }

        .od-marquee {
          animation: odMarquee 28s linear infinite;
          width: max-content;
        }

        .reveal {
          opacity: 0;
          transform: translateY(26px);
          transition:
            opacity 0.75s ease,
            transform 0.75s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .reveal-in {
          opacity: 1;
          transform: translateY(0);
        }

        .od-grid {
          background-image:
            linear-gradient(rgba(124, 31, 162, 0.05) 1px, transparent 1px),
            linear-gradient(
              90deg,
              rgba(124, 31, 162, 0.05) 1px,
              transparent 1px
            );
          background-size: 52px 52px;
        }

        .od-noise {
          background-image: radial-gradient(
            rgba(255, 255, 255, 0.08) 0.65px,
            transparent 0.65px
          );
          background-size: 7px 7px;
        }

        @media (prefers-reduced-motion: reduce) {
          html {
            scroll-behavior: auto;
          }

          .od-float,
          .od-blob,
          .od-word,
          .od-pulse,
          .od-shimmer,
          .od-marquee {
            animation: none !important;
          }

          .reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>

      {/* NAVBAR */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          pastHero
            ? "border-b border-white/10 bg-[#170b22]/92 shadow-2xl shadow-purple-950/20 backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
          <a
            href="#top"
            aria-label="ODORAMALL home"
            className="relative z-10 flex items-center gap-2.5"
          >
            <Image
              src={logo}
              alt="ODORAMALL"
              width={72}
              height={72}
              className="h-11 w-auto object-contain"
            />
          </a>

          <nav
            className={`hidden items-center gap-1 rounded-full border px-2 py-2 text-[13px] font-medium backdrop-blur-xl md:flex ${
              pastHero
                ? "border-white/10 bg-white/5 text-white/75"
                : "border-white/15 bg-black/10 text-white/80"
            }`}
          >
            {[
              ["#problem", "Why we built it"],
              ["#discover", "Explore"],
              ["#vendor-experience", "For vendors"],
              ["#how-it-works", "How it works"]
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-full px-4 py-2.5 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={() => openDialog("shopper")}
              className="rounded-full px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Sign in
            </button>

            <button
              onClick={() => openDialog("vendor")}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#4c166f] shadow-lg shadow-black/15 transition hover:-translate-y-0.5 hover:bg-[#f5d0fe]"
            >
              Start selling
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="relative z-10 grid size-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-xl md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* MOBILE NAV */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#170b22]/96 px-6 pt-28 text-white backdrop-blur-2xl md:hidden">
          <nav className="mx-auto grid max-w-lg gap-3">
            {[
              ["#problem", "Why we built it"],
              ["#categories", "Explore categories"],
              ["#discover", "The shopping experience"],
              ["#vendor-experience", "For vendors"],
              ["#how-it-works", "How it works"],
              ["#membership", "Membership"]
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-lg font-semibold transition hover:bg-white/10"
              >
                {label}
                <ChevronRight size={18} className="text-fuchsia-300" />
              </a>
            ))}

            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                className="rounded-2xl border border-white/15 bg-white/5 px-4 py-4 font-semibold"
                onClick={() => {
                  setMenuOpen(false);
                  openDialog("shopper");
                }}
              >
                Sign in
              </button>

              <button
                className="rounded-2xl bg-[#d946ef] px-4 py-4 font-bold text-white"
                onClick={() => {
                  setMenuOpen(false);
                  openDialog("vendor");
                }}
              >
                Become a vendor
              </button>
            </div>
          </nav>
        </div>
      )}

      {/* HERO */}
      <section className="relative isolate min-h-[780px] overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src={heroImage}
            alt="Happy shoppers carrying ODORAMALL bags"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_30%]"
          />

          <div className="absolute inset-0 bg-[#1b0c27]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#16091f]/95 via-[#1e102a]/70 to-[#1e102a]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1329] via-transparent to-[#1e1329]/20" />
        </div>

        <div className="mx-auto flex min-h-[780px] max-w-7xl items-end px-6 pb-24 pt-40 lg:px-10 lg:pb-32">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-xl">
              <span className="od-pulse size-2 rounded-full bg-fuchsia-300" />
              Nigeria&apos;s growing marketplace
            </div>

            <h1 className="max-w-4xl text-[3.5rem] font-semibold leading-[0.94] tracking-[-0.065em] text-white sm:text-6xl lg:text-[5.8rem]">
              Your business
              <br />
              deserves to be{" "}
              <span
                key={wordIndex}
                className="od-word inline-block bg-gradient-to-r from-[#f3b6ff] to-[#d946ef] bg-clip-text text-transparent"
              >
                discovered.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-[17px] leading-8 text-white/70 sm:text-lg">
              ODORAMALL brings Nigerian businesses and customers together —
              making it easier to discover great products, connect with sellers,
              and buy with confidence.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ArrowButton onClick={() => openDialog("vendor")}>
                Start selling
              </ArrowButton>

              <button
                onClick={() => openDialog("shopper")}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                Explore the market
                <Search
                  size={16}
                  className="transition-transform group-hover:scale-110"
                />
              </button>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-white/55">
              <span className="flex items-center gap-2">
                <Check size={15} className="text-fuchsia-300" />
                Discover local businesses
              </span>

              <span className="flex items-center gap-2">
                <Check size={15} className="text-fuchsia-300" />
                Shop with confidence
              </span>

              <span className="flex items-center gap-2">
                <Check size={15} className="text-fuchsia-300" />
                Built for Nigerian sellers
              </span>
            </div>
          </div>
        </div>

        {/* Hero floating marketplace card */}
        <div className="pointer-events-none absolute right-[6%] top-[31%] hidden w-[330px] lg:block">
          <div className="od-float rounded-[2rem] border border-white/15 bg-[#160b21]/65 p-4 shadow-[0_35px_100px_rgba(0,0,0,.4)] backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[.18em] text-fuchsia-300">
                  Discover
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Stores worth knowing
                </p>
              </div>

              <span className="grid size-8 place-items-center rounded-full bg-white/10">
                <Search size={14} className="text-white/70" />
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/[.06] p-3">
              <div className="flex items-center gap-2">
                <Search size={13} className="text-white/40" />
                <span className="text-xs text-white/35">
                  Search products, stores...
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {["Fashion", "Beauty", "Tech", "Food"].map((item, i) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[.045] p-3"
                >
                  <div className="mb-7 grid size-8 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-400/30 to-violet-400/10 text-xs">
                    {["✦", "✿", "◈", "⌁"][i]}
                  </div>

                  <p className="text-xs font-semibold text-white/90">{item}</p>

                  <p className="mt-1 text-[9px] text-white/35">
                    Explore stores
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-7 left-0 right-0 flex justify-center">
          <button
            onClick={() => setTourOpen(true)}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 py-2.5 text-xs font-semibold text-white/80 backdrop-blur-xl transition hover:bg-white/10 hover:text-white"
          >
            <Sparkles size={14} className="text-fuchsia-200" />
            See how ODORAMALL works
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </section>

      {/* STORY STRIP */}
      <section className="border-b border-[#e9dcef] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#e9dcef] sm:grid-cols-4 lg:px-10">
          {[
            ["01", "Discover", "Find businesses beyond your feed."],
            ["02", "Connect", "Talk before you buy."],
            ["03", "Buy", "Pay with confidence."],
            ["04", "Grow", "Give businesses room to grow."]
          ].map(([number, title, copy]) => (
            <a
              href={
                number === "01"
                  ? "#discover"
                  : number === "04"
                    ? "#vendor-experience"
                    : "#discover"
              }
              key={number}
              className="group px-5 py-7 transition-colors hover:bg-[#f7effa] sm:px-7"
            >
              <span className="text-[10px] font-bold tracking-[.15em] text-[#b18bbd]">
                {number}
              </span>

              <p className="mt-3 font-semibold text-[#351740] transition-colors group-hover:text-[#69239a]">
                {title}
              </p>

              <p className="mt-1 text-xs leading-5 text-[#89758f]">{copy}</p>
            </a>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section
        id="problem"
        className="relative overflow-hidden bg-[#faf7fd] py-28"
      >
        <div className="absolute inset-0 od-grid opacity-50" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <SectionLabel>Why we built it</SectionLabel>

            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-[#281530] sm:text-5xl lg:text-6xl">
              The problem isn&apos;t that great businesses don&apos;t exist.
              <span className="text-[#8b3db1]">
                {" "}
                It&apos;s that finding them shouldn&apos;t be this hard.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#75647c]">
              Every day, brilliant businesses sell through scattered pages,
              private messages and word of mouth. Customers want to discover
              them. Sellers want to be found. The connection is what is missing.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-5 lg:grid-cols-3">
            {problems.map(({ number, title, copy, icon: Icon }, i) => (
              <Reveal key={number} delay={i * 100}>
                <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-[#e8dcef] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#69239a] hover:bg-[#4c166f] hover:shadow-[0_30px_70px_rgba(76,22,111,.22)]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[.15em] text-[#b295bc] transition-colors group-hover:text-fuchsia-200">
                      {number}
                    </span>

                    <span className="grid size-11 place-items-center rounded-xl bg-[#f5eefb] text-[#7c1fa2] transition-all duration-500 group-hover:bg-white/10 group-hover:text-fuchsia-200">
                      <Icon size={19} />
                    </span>
                  </div>

                  <h3 className="mt-16 text-2xl font-semibold tracking-[-.035em] text-[#29152f] transition-colors duration-500 group-hover:text-white">
                    {title}
                  </h3>

                  <p className="mt-4 leading-7 text-[#78687f] transition-colors duration-500 group-hover:text-white/65">
                    {copy}
                  </p>

                  <div className="mt-8 h-px w-10 bg-[#d8c5df] transition-all duration-500 group-hover:w-full group-hover:bg-fuchsia-300/40" />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE SOLUTION */}
      <section className="relative overflow-hidden bg-[#170b22] py-28 text-white">
        <div className="absolute inset-0 od-noise opacity-40" />

        <div className="absolute -left-32 top-20 size-96 rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="absolute -right-32 bottom-0 size-[30rem] rounded-full bg-violet-600/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
            <Reveal>
              <SectionLabel>
                <span className="text-fuchsia-300">Meet ODORAMALL</span>
              </SectionLabel>

              <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">
                A better place for businesses to be found.
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/55">
                We are building a marketplace where discovery, conversation,
                payment and trust live in the same experience.
              </p>

              <div className="mt-9">
                <ArrowButton light onClick={() => openDialog("shopper")}>
                  Explore the marketplace
                </ArrowButton>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="grid gap-3 sm:grid-cols-2">
                {platformFeatures.map(({ icon: Icon, title, copy }, i) => (
                  <article
                    key={title}
                    className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[.055] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-fuchsia-300/30 hover:bg-[#542078]"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-fuchsia-200 transition group-hover:bg-white/15">
                      <Icon size={18} />
                    </span>

                    <h3 className="mt-7 text-lg font-semibold text-white">
                      {title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-white/45 transition group-hover:text-white/70">
                      {copy}
                    </p>

                    <span className="absolute -bottom-12 -right-12 size-32 rounded-full bg-fuchsia-400/10 blur-2xl transition duration-500 group-hover:bg-fuchsia-400/25" />
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CATEGORY DISCOVERY */}
      <section
        id="categories"
        className="relative overflow-hidden bg-[#f5eefb] py-28"
      >
        <div className="absolute inset-0 od-grid opacity-40" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <SectionLabel>Explore the market</SectionLabel>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl lg:text-6xl">
              There&apos;s probably something here for you.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#75647c]">
              From the things you wear to the things you use every day, discover
              businesses worth knowing.
            </p>
          </Reveal>

          <div className="mt-10 flex gap-2 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category, index) => (
              <button
                key={category.name}
                onClick={() => setActiveCategory(index)}
                className={`shrink-0 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                  activeCategory === index
                    ? "border-[#69239a] bg-[#69239a] text-white shadow-lg shadow-purple-300/30"
                    : "border-[#ded0e7] bg-white/70 text-[#6f6079] hover:border-[#b894c8] hover:bg-white"
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-[0_25px_80px_rgba(77,34,105,.1)]">
            <div
              className={`relative overflow-hidden bg-gradient-to-br ${categories[activeCategory].gradient} p-7 sm:p-10 lg:p-12`}
            >
              <div className="absolute -right-20 -top-20 size-80 rounded-full bg-white/50 blur-3xl" />

              <div className="relative grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
                <div>
                  <p className="text-[10px] font-bold tracking-[.18em] text-[#8b3db1]">
                    {categories[activeCategory].eyebrow}
                  </p>

                  <h3 className="mt-4 text-4xl font-semibold tracking-[-.045em] text-[#29152f]">
                    {categories[activeCategory].title}
                  </h3>

                  <p className="mt-4 max-w-md leading-7 text-[#71617a]">
                    {categories[activeCategory].description}
                  </p>

                  <ArrowButton onClick={() => openDialog("shopper")}>
                    Explore {categories[activeCategory].name}
                  </ArrowButton>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {categories[activeCategory].products.map((product, index) => (
                    <button
                      key={product}
                      onClick={() => openDialog("shopper")}
                      className="group relative min-h-52 overflow-hidden rounded-[1.5rem] border border-[#e6d8eb] bg-white p-4 text-left shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#69239a] hover:bg-[#4c166f] hover:shadow-[0_25px_60px_rgba(76,22,111,.25)]"
                    >
                      <div className="absolute right-0 top-0 size-28 rounded-full bg-fuchsia-400/10 blur-2xl transition group-hover:bg-fuchsia-300/20" />

                      <div className="relative flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="grid size-9 place-items-center rounded-xl bg-[#f5eefb] text-xs font-bold text-[#7c1fa2] transition group-hover:bg-white/10 group-hover:text-fuchsia-200">
                            0{index + 1}
                          </span>

                          <ArrowRight
                            size={16}
                            className="text-[#b8a4bf] transition group-hover:translate-x-1 group-hover:text-white"
                          />
                        </div>

                        <div>
                          <div className="mb-4 aspect-[1.6/1] overflow-hidden rounded-xl bg-gradient-to-br from-[#eee0f4] to-[#d9c4e4] transition group-hover:from-[#67258b] group-hover:to-[#38104f]">
                            <div className="grid h-full place-items-center text-3xl opacity-40 transition group-hover:scale-110 group-hover:opacity-70">
                              {categories[activeCategory].icon}
                            </div>
                          </div>

                          <p className="font-semibold text-[#29152f] transition group-hover:text-white">
                            {product}
                          </p>

                          <p className="mt-1 text-xs text-[#918196] transition group-hover:text-white/50">
                            Discover businesses →
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL MARKETPLACE PREVIEW */}
      <section
        id="discover"
        className="relative overflow-hidden bg-[#160b21] py-28 text-white"
      >
        <div className="absolute inset-0 od-noise opacity-30" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[.65fr_1.35fr] lg:items-center">
            <Reveal>
              <SectionLabel>
                <span className="text-fuchsia-300">This is the experience</span>
              </SectionLabel>

              <h2 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-.055em] sm:text-5xl">
                Don&apos;t just find a product.
                <br />
                <span className="text-fuchsia-300">
                  Find the person behind it.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-white/50">
                ODORAMALL is designed around discovery. Search for what you
                need, find a business, ask a question and buy when you&apos;re
                ready.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {["All", "Fashion", "Beauty", "Tech", "Food"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setMarketCategory(item)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                      marketCategory === item
                        ? "border-fuchsia-400 bg-fuchsia-400 text-[#2a0b39]"
                        : "border-white/10 bg-white/5 text-white/55 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#24102f] p-3 shadow-[0_40px_100px_rgba(0,0,0,.35)] sm:p-5">
                <div className="absolute -right-20 -top-20 size-80 rounded-full bg-fuchsia-600/15 blur-3xl" />

                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#12091a]">
                  {/* marketplace header */}
                  <div className="flex flex-col gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid size-9 place-items-center rounded-xl bg-white/10">
                        <ShoppingBag size={16} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold">Discover</p>
                        <p className="text-[10px] text-white/35">
                          Businesses worth knowing
                        </p>
                      </div>
                    </div>

                    <div className="flex h-10 flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/[.04] px-3 sm:max-w-xs">
                      <Search size={14} className="text-white/35" />
                      <span className="text-xs text-white/30">
                        Search products, stores...
                      </span>
                    </div>
                  </div>

                  {/* featured */}
                  <div className="grid gap-4 p-5 sm:grid-cols-[1.25fr_.75fr]">
                    <div className="group relative min-h-[310px] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-[#63227f] via-[#421355] to-[#21102c] p-6">
                      <div className="absolute -right-20 -top-20 size-64 rounded-full bg-fuchsia-400/20 blur-3xl" />

                      <div className="relative flex h-full flex-col justify-between">
                        <div className="flex items-start justify-between">
                          <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.15em] text-fuchsia-200">
                            Featured store
                          </span>

                          <Heart
                            size={17}
                            className="text-white/40 transition group-hover:fill-fuchsia-300 group-hover:text-fuchsia-300"
                          />
                        </div>

                        <div>
                          <div className="mb-6 grid size-24 place-items-center rounded-3xl border border-white/10 bg-white/10 text-4xl shadow-2xl">
                            ✦
                          </div>

                          <p className="text-[10px] font-bold uppercase tracking-[.15em] text-fuchsia-200">
                            {marketCategory === "All"
                              ? "Fashion"
                              : marketCategory}
                          </p>

                          <h3 className="mt-2 text-2xl font-semibold tracking-[-.03em]">
                            The Local Edit
                          </h3>

                          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-white/45">
                            <span className="flex items-center gap-1">
                              <Star
                                size={12}
                                className="fill-fuchsia-300 text-fuchsia-300"
                              />
                              4.9
                            </span>

                            <span className="flex items-center gap-1">
                              <MapPin size={12} />
                              Abuja
                            </span>

                            <span className="text-emerald-300">Verified</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid gap-4">
                      {[
                        {
                          name: "Premium Ankara Set",
                          price: "₦45,000",
                          icon: "✦"
                        },
                        {
                          name: "Everyday Essentials",
                          price: "₦18,500",
                          icon: "◈"
                        }
                      ].map((product) => (
                        <button
                          key={product.name}
                          onClick={() => openDialog("shopper")}
                          className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[.045] p-4 text-left transition-all duration-500 hover:-translate-y-1 hover:border-fuchsia-300/30 hover:bg-[#542078]"
                        >
                          <div className="flex items-start justify-between">
                            <div className="grid size-14 place-items-center rounded-2xl bg-white/[.07] text-2xl transition group-hover:bg-white/10">
                              {product.icon}
                            </div>

                            <ArrowRight
                              size={15}
                              className="text-white/25 transition group-hover:translate-x-1 group-hover:text-white"
                            />
                          </div>

                          <p className="mt-8 text-sm font-semibold text-white">
                            {product.name}
                          </p>

                          <p className="mt-1 text-sm font-semibold text-fuchsia-300">
                            {product.price}
                          </p>

                          <p className="mt-2 text-[10px] text-white/30">
                            View product →
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* vendor row */}
                  <div className="border-t border-white/10 px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-fuchsia-400 to-violet-500 text-xs font-bold text-[#250b33]">
                          TE
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-white">
                            The Local Edit
                          </p>

                          <p className="text-[10px] text-white/30">
                            Fashion · Abuja · Verified seller
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => openDialog("shopper")}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-[10px] font-semibold text-white/60 transition hover:bg-white/10 hover:text-white"
                      >
                        Visit store
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SHOPPER JOURNEY */}
      <section className="relative overflow-hidden bg-white py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <SectionLabel>The journey</SectionLabel>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl lg:text-6xl">
              You find it. You ask. You buy.
              <span className="text-[#8b3db1]"> We keep you in the loop.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#75647c]">
              Shopping should feel like a journey, not a scavenger hunt between
              social media, messages and payment screens.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
            <div className="grid gap-2">
              {shopperFlow.map(({ title, copy, icon: Icon }, index) => (
                <button
                  key={title}
                  onClick={() => setFlowStep(index)}
                  className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                    flowStep === index
                      ? "border-[#69239a] bg-[#4c166f] text-white shadow-xl"
                      : "border-[#e8dcef] bg-white hover:-translate-y-1 hover:border-[#69239a] hover:bg-[#f8f0fb]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-xl transition ${
                        flowStep === index
                          ? "bg-white/10 text-fuchsia-200"
                          : "bg-[#f5eefb] text-[#7c1fa2] group-hover:bg-[#69239a] group-hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                    </span>

                    <span>
                      <span
                        className={`block text-sm font-semibold ${
                          flowStep === index ? "text-white" : "text-[#301737]"
                        }`}
                      >
                        {title}
                      </span>

                      <span
                        className={`mt-1 block text-xs leading-5 ${
                          flowStep === index
                            ? "text-white/55"
                            : "text-[#84728a]"
                        }`}
                      >
                        {copy}
                      </span>
                    </span>

                    <ChevronRight
                      size={17}
                      className={`ml-auto transition ${
                        flowStep === index
                          ? "translate-x-1 text-fuchsia-300"
                          : "text-[#c1adc8] group-hover:translate-x-1"
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-[2rem] bg-[#170b22] p-5 text-white shadow-[0_30px_80px_rgba(39,10,58,.2)] sm:p-8">
              <div className="absolute -right-20 -top-20 size-64 rounded-full bg-fuchsia-500/15 blur-3xl" />

              <div className="relative flex min-h-[390px] flex-col">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={15} className="text-fuchsia-300" />
                    <span className="text-xs font-semibold">ODORAMALL</span>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-bold text-emerald-300">
                    <span className="size-1.5 rounded-full bg-emerald-300" />
                    Secure
                  </span>
                </div>

                <div className="flex flex-1 items-center justify-center py-10">
                  <div
                    key={flowStep}
                    className="w-full max-w-lg rounded-[1.75rem] border border-white/10 bg-white/[.06] p-6 shadow-2xl"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[.16em] text-fuchsia-300">
                        Step 0{flowStep + 1}
                      </span>

                      <span className="text-[10px] text-white/25">
                        {shopperFlow[flowStep].title}
                      </span>
                    </div>

                    <div className="mt-8 flex items-center gap-5">
                      <div className="grid size-24 shrink-0 place-items-center rounded-3xl bg-gradient-to-br from-fuchsia-400/30 to-violet-500/20 text-4xl">
                        {["⌕", "✦", "₦", "✓"][flowStep]}
                      </div>

                      <div>
                        <h3 className="text-2xl font-semibold">
                          {shopperFlow[flowStep].title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-white/45">
                          {shopperFlow[flowStep].copy}
                        </p>
                      </div>
                    </div>

                    <div className="mt-8 flex gap-2">
                      {shopperFlow.map((_, index) => (
                        <div
                          key={index}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            index <= flowStep
                              ? "flex-1 bg-fuchsia-400"
                              : "w-8 bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="bg-[#f5eefb] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <SectionLabel>A simpler way to sell</SectionLabel>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">
              Stop running your business across five different apps.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#75647c]">
              ODORAMALL brings the important parts of selling together, so your
              tools can work with your business instead of creating more work
              for you.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-[2rem] border border-[#e2d3e8] bg-white p-7 sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#f3e8f7] text-[#9b718f]">
                    <Clock3 size={18} />
                  </span>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#aa91b1]">
                      Before
                    </p>
                    <h3 className="mt-1 text-xl font-semibold">
                      Too many places to keep track of.
                    </h3>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  {[
                    "Instagram → customer discovery",
                    "WhatsApp → conversations",
                    "Bank transfer → payments",
                    "Notebook / spreadsheet → orders",
                    "Separate delivery service → tracking"
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-[#eee5f1] bg-[#faf8fb] px-4 py-3 text-sm text-[#806f86]"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-[2rem] bg-[#4c166f] p-7 text-white shadow-[0_30px_70px_rgba(76,22,111,.2)] sm:p-9">
                <div className="absolute -right-20 -top-20 size-64 rounded-full bg-fuchsia-400/15 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-fuchsia-200">
                      <Sparkles size={18} />
                    </span>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.16em] text-fuchsia-200">
                        With ODORAMALL
                      </p>

                      <h3 className="mt-1 text-xl font-semibold">
                        One place to keep things moving.
                      </h3>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3">
                    {[
                      ["Your storefront", Store],
                      ["Your products", Package],
                      ["Your customers", Users],
                      ["Your payments", CreditCard],
                      ["Your orders", Truck]
                    ].map(([item, Icon]) => (
                      <div
                        key={item as string}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.06] px-4 py-3 transition hover:bg-white/10"
                      >
                        <span className="grid size-8 place-items-center rounded-lg bg-white/10 text-fuchsia-200">
                          <Icon size={14} />
                        </span>

                        <span className="text-sm font-medium">
                          {item as string}
                        </span>

                        <Check size={14} className="ml-auto text-emerald-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VENDOR EXPERIENCE */}
      <section
        id="vendor-experience"
        className="relative overflow-hidden bg-[#faf7fd] py-28"
      >
        <div className="absolute inset-0 od-grid opacity-40" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <SectionLabel>For business owners</SectionLabel>

            <h2 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-.055em] sm:text-5xl lg:text-6xl">
              Your business deserves more than an Instagram page.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#75647c]">
              Give customers somewhere to discover your business, understand
              what you offer, talk to you and come back when they are ready to
              buy again.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
            <div className="space-y-3">
              {vendorSteps.map(({ number, title, copy, icon: Icon }, index) => (
                <Reveal key={title} delay={index * 80}>
                  <button
                    onClick={() => setFlowStep(index)}
                    className="group flex w-full items-start gap-4 rounded-[1.5rem] border border-[#e8dcef] bg-white p-5 text-left transition-all duration-500 hover:-translate-y-1 hover:border-[#69239a] hover:bg-[#4c166f] hover:shadow-[0_20px_55px_rgba(76,22,111,.16)]"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f5eefb] text-[#7c1fa2] transition group-hover:bg-white/10 group-hover:text-fuchsia-200">
                      <Icon size={18} />
                    </span>

                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="text-[10px] font-bold tracking-[.12em] text-[#b39ab9] transition group-hover:text-fuchsia-200">
                          {number}
                        </span>

                        <span className="font-semibold text-[#301737] transition group-hover:text-white">
                          {title}
                        </span>
                      </span>

                      <span className="mt-1 block text-sm leading-6 text-[#7d6d83] transition group-hover:text-white/60">
                        {copy}
                      </span>
                    </span>

                    <ChevronRight
                      size={17}
                      className="ml-auto mt-1 shrink-0 text-[#b9a3c5] transition group-hover:translate-x-1 group-hover:text-fuchsia-200"
                    />
                  </button>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-[2rem] bg-[#170b22] p-4 shadow-[0_30px_80px_rgba(39,10,58,.28)] sm:p-6">
                <div className="absolute -right-20 -top-20 size-64 rounded-full bg-fuchsia-500/20 blur-3xl" />

                <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[.05]">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.14em] text-fuchsia-300">
                        Your shop
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white">
                        Good morning, business owner 👋
                      </p>
                    </div>

                    <div className="grid size-9 place-items-center rounded-xl bg-white/10 text-white">
                      <LayoutDashboard size={16} />
                    </div>
                  </div>

                  <div className="grid gap-3 p-5 sm:grid-cols-3">
                    {[
                      ["Store visits", "1,284", "+18%"],
                      ["Orders", "42", "+12%"],
                      ["Sales", "₦486k", "+24%"]
                    ].map(([label, value, growth]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-white/10 bg-white/[.05] p-4"
                      >
                        <p className="text-[9px] uppercase tracking-[.12em] text-white/35">
                          {label}
                        </p>

                        <p className="mt-2 text-xl font-semibold text-white">
                          {value}
                        </p>

                        <p className="mt-1 flex items-center gap-1 text-[10px] text-emerald-300">
                          <TrendingUp size={11} />
                          {growth}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-5 pt-0">
                    <div className="rounded-2xl border border-white/10 bg-white/[.05] p-5">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-white">
                          Recent activity
                        </p>

                        <span className="text-[10px] text-white/30">
                          View all
                        </span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {[
                          [
                            "New order from Sarah",
                            "Ankara Set · ₦45,000",
                            Package
                          ],
                          [
                            "New customer message",
                            "Is this available in XL?",
                            MessageSquare
                          ],
                          [
                            "Product running low",
                            "Premium Sneakers · 3 left",
                            BarChart3
                          ]
                        ].map(([title, subtitle, Icon]) => (
                          <div
                            key={title as string}
                            className="flex items-center gap-3 rounded-xl bg-white/[.04] p-3"
                          >
                            <span className="grid size-8 place-items-center rounded-lg bg-fuchsia-400/10 text-fuchsia-300">
                              <Icon size={14} />
                            </span>

                            <span>
                              <span className="block text-xs font-medium text-white/75">
                                {title as string}
                              </span>

                              <span className="mt-0.5 block text-[10px] text-white/30">
                                {subtitle as string}
                              </span>
                            </span>

                            <Check
                              size={13}
                              className="ml-auto text-emerald-300"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal>
              <SectionLabel>What you get</SectionLabel>

              <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">
                More visibility.
                <br />
                More trust.
                <br />
                <span className="text-[#8b3db1]">Less chaos.</span>
              </h2>

              <p className="mt-6 max-w-md leading-7 text-[#75647c]">
                We want selling online to feel less like juggling tools and more
                like running a business.
              </p>
            </Reveal>

            <div className="grid gap-3">
              {benefits.map((benefit, index) => (
                <Reveal key={benefit} delay={index * 70}>
                  <div className="group flex items-center gap-5 rounded-2xl border border-[#e8dcef] bg-white p-5 transition-all duration-500 hover:-translate-x-1 hover:border-[#69239a] hover:bg-[#4c166f] hover:shadow-[0_20px_55px_rgba(76,22,111,.15)]">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f5eefb] text-[#7c1fa2] transition group-hover:bg-white/10 group-hover:text-fuchsia-200">
                      <Check size={18} strokeWidth={2.5} />
                    </span>

                    <span className="text-base font-semibold text-[#342039] transition group-hover:text-white">
                      {benefit}
                    </span>

                    <ArrowRight
                      size={16}
                      className="ml-auto text-[#c1acc8] transition group-hover:translate-x-1 group-hover:text-fuchsia-200"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section
        id="membership"
        className="mx-auto max-w-7xl px-6 py-28 lg:px-10"
      >
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#3b0764] via-[#4c166f] to-[#641f83] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="absolute -right-20 -top-20 size-80 rounded-full bg-fuchsia-400/15 blur-3xl" />

            <div className="relative grid gap-12 lg:grid-cols-[1fr_.85fr] lg:items-center">
              <div>
                <SectionLabel>
                  <span className="text-fuchsia-200">Vendor membership</span>
                </SectionLabel>

                <h2 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.03] tracking-[-.055em] sm:text-5xl">
                  Put your business where customers can actually find it.
                </h2>

                <p className="mt-6 max-w-xl text-lg leading-8 text-white/55">
                  Start with a simple monthly membership built for local
                  businesses ready to move beyond scattered social pages.
                </p>

                <div className="mt-8">
                  <ArrowButton light onClick={() => openDialog("vendor")}>
                    Apply to become a vendor
                  </ArrowButton>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-white/[.07] p-6">
                <p className="text-sm font-semibold">
                  Your membership gives you:
                </p>

                <ul className="mt-6 space-y-4">
                  {benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex gap-3 text-sm leading-6 text-white/65"
                    >
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-fuchsia-300 text-[#3b0764]">
                        <Check size={12} strokeWidth={3} />
                      </span>

                      {benefit}
                    </li>
                  ))}
                </ul>

                <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-5 text-white/35">
                  Transparent monthly pricing will be confirmed before your shop
                  goes live.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-[#f5eefb] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="max-w-3xl">
            <SectionLabel>Simple from day one</SectionLabel>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">
              From application to your first customer.
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-[#75647c]">
              No complicated setup. We guide you through the process and help
              you get your business ready for the marketplace.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Apply",
                copy: "Tell us about your business and what you sell."
              },
              {
                title: "Get verified",
                copy: "We review your business so customers can shop with confidence."
              },
              {
                title: "Start growing",
                copy: "Set up your shop and get in front of new customers."
              }
            ].map(({ title, copy }, index) => (
              <Reveal key={title} delay={index * 100}>
                <div className="group relative overflow-hidden rounded-[1.75rem] border border-[#e5d8ea] bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#69239a] hover:bg-[#4c166f] hover:shadow-[0_25px_65px_rgba(76,22,111,.18)]">
                  <span className="grid size-10 place-items-center rounded-full bg-[#f5eefb] text-xs font-bold text-[#7c1fa2] transition group-hover:bg-white/10 group-hover:text-fuchsia-200">
                    0{index + 1}
                  </span>

                  <h3 className="mt-12 text-2xl font-semibold text-[#301737] transition group-hover:text-white">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-[#796980] transition group-hover:text-white/60">
                    {copy}
                  </p>

                  <ArrowRight
                    size={17}
                    className="mt-8 text-[#b9a3c5] transition group-hover:translate-x-1 group-hover:text-fuchsia-200"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AFFILIATE */}
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-[1.75rem] border border-[#e8dcef] bg-white px-7 py-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f3e6f7] text-[#7c1fa2]">
                <Users size={20} />
              </span>

              <div>
                <h3 className="text-lg font-semibold">
                  There&apos;s another way to participate.
                </h3>

                <p className="mt-1 max-w-xl text-sm leading-6 text-[#76657d]">
                  Our affiliate program is coming after the core marketplace
                  launches, giving people another way to earn by introducing
                  customers to products they love.
                </p>
              </div>
            </div>

            <span className="shrink-0 rounded-full bg-[#f5eefb] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-[#7c1fa2]">
              Coming soon
            </span>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-[#faf7fd] py-28">
        <div className="mx-auto max-w-4xl px-6">
          <Reveal className="text-center">
            <SectionLabel>Got questions?</SectionLabel>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-.055em] sm:text-5xl">
              Still wondering if ODORAMALL is for you?
            </h2>
          </Reveal>

          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-[#e6dcef] bg-white">
            {faqs.map((item, i) => (
              <div
                key={item.q}
                className="border-b border-[#eee6f1] last:border-0"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left text-sm font-semibold transition hover:bg-[#fbf8fd]"
                >
                  {item.q}

                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[#7c1fa2] transition-transform ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid px-6 text-sm leading-7 text-[#75647c] transition-all duration-300 ${
                    openFaq === i
                      ? "grid-rows-[1fr] pb-6 opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">{item.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#160b21] py-32 text-white">
        <div className="absolute inset-0 od-noise opacity-30" />

        <div className="absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/15 blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-white/10 bg-white/5 text-fuchsia-300">
              <Sparkles size={22} />
            </div>

            <p className="mt-7 text-[11px] font-semibold uppercase tracking-[.2em] text-fuchsia-300">
              The market is waiting
            </p>

            <h2 className="mx-auto mt-5 max-w-4xl text-5xl font-semibold leading-[.98] tracking-[-.065em] sm:text-6xl lg:text-7xl">
              So, let&apos;s make your business easier to discover.
            </h2>

            <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/45">
              Discover local businesses, or put your own business in front of
              people who are ready to discover something new.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ArrowButton light onClick={() => openDialog("vendor")}>
                Start selling
              </ArrowButton>

              <button
                onClick={() => openDialog("shopper")}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
              >
                Explore the marketplace
                <Search
                  size={16}
                  className="transition group-hover:scale-110"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2a0e47] px-6 py-10 text-[#c9b3dc]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row sm:items-end lg:px-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <Image src="/logo.png" alt="ODORAMALL" width={34} height={34} />

              <span className="font-semibold tracking-[-.04em]">ODORAMALL</span>
            </div>

            <p className="mt-4 text-sm">
              Discover local. Buy with confidence. Grow together.
            </p>
          </div>

          <a
            className="rounded-full border border-white/15 p-2.5 transition-colors hover:border-white/30 hover:bg-white/5"
            href="#top"
            aria-label="Back to top"
          >
            <Globe2 size={17} />
          </a>
        </div>
      </footer>

      {/* MOBILE CTA */}
      <div
        className={`fixed inset-x-4 bottom-4 z-40 flex items-center justify-between gap-3 rounded-full bg-[#1e1329] px-5 py-3.5 text-white shadow-2xl transition-all duration-300 md:hidden ${
          pastHero
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <span className="text-sm font-semibold">Ready to sell?</span>

        <button
          onClick={() => openDialog("vendor")}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#d946ef] px-4 py-2 text-sm font-bold"
        >
          Start now
          <ArrowRight size={15} />
        </button>
      </div>

      {/* TOUR */}
      {tourOpen && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-[#0e0714]/80 p-5 backdrop-blur-md">
          <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#1b0d28] p-7 text-white shadow-2xl sm:p-9">
            <button
              onClick={() => setTourOpen(false)}
              className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-white/10 text-white/60 transition hover:bg-white/15 hover:text-white"
              aria-label="Close tour"
            >
              <X size={17} />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-fuchsia-300">
              <Sparkles size={15} />
              ODORAMALL
            </div>

            <div className="mt-8 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-400 to-violet-500 text-xl font-black text-[#210b2d]">
              0{tourStep + 1}
            </div>

            <h3 className="mt-6 text-3xl font-semibold tracking-[-.04em]">
              {
                [
                  "Discover businesses worth knowing.",
                  "Talk directly before you buy.",
                  "Shop with confidence.",
                  "Grow your own business."
                ][tourStep]
              }
            </h3>

            <p className="mt-4 leading-7 text-white/50">
              {
                [
                  "Browse categories, products and services from businesses joining the ODORAMALL marketplace.",
                  "Use real-time chat to ask vendors questions and understand what you're buying.",
                  "Secure payments, order tracking and reviews are designed to make shopping feel safer.",
                  "Create a storefront, add products and reach customers beyond your immediate neighbourhood."
                ][tourStep]
              }
            </p>

            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((index) => (
                  <button
                    key={index}
                    onClick={() => setTourStep(index)}
                    aria-label={`Tour step ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      tourStep === index
                        ? "w-8 bg-fuchsia-400"
                        : "w-2 bg-white/20"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  if (tourStep < 3) {
                    setTourStep((step) => step + 1);
                  } else {
                    setTourOpen(false);
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#4c166f] transition hover:bg-fuchsia-100"
              >
                {tourStep < 3 ? "Next" : "Finish"}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AUTH */}
      {dialog && <AuthDialog type={dialog} onClose={() => setDialog(null)} />}
    </main>
  );
}
