"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Globe2,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  X
} from "lucide-react";
import { AuthDialog } from "@/components/auth-dialog";
import Image from "next/image";
import logo from "./icon.png";

const benefits = [
  "A trusted storefront for your business",
  "Reach customers beyond your neighbourhood",
  "Manage products, orders and sales in one place"
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialog, setDialog] = useState<"vendor" | "shopper" | null>(null);
  const openDialog = (type: "vendor" | "shopper") => setDialog(type);

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf7fd] text-[#1e1329]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a className="flex items-center gap-2.5" href="#top">
          <Image
            src={logo}
            alt="ODORAMALL"
            width={100}
            height={100}
            // className="h-10 w-auto"
          />
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#6b5d7a] md:flex">
          <a className="transition-colors hover:text-[#7c1fa2]" href="#why">
            Why ODORAMALL
          </a>
          <a
            className="transition-colors hover:text-[#7c1fa2]"
            href="#membership"
          >
            Membership
          </a>
          <a
            className="transition-colors hover:text-[#7c1fa2]"
            href="#how-it-works"
          >
            How it works
          </a>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <button
            onClick={() => openDialog("shopper")}
            className="text-sm font-semibold transition-colors hover:text-[#7c1fa2]"
          >
            Sign in
          </button>
          <button
            onClick={() => openDialog("vendor")}
            className="rounded-full bg-[#6d28d9] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5b21b6]"
          >
            Become a vendor
          </button>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-10 place-items-center rounded-full border border-[#ded0ea] md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={19} /> : <Menu size={20} />}
        </button>
      </header>
      {menuOpen && (
        <nav className="mx-6 mb-5 grid gap-4 rounded-2xl border border-[#e6dcef] bg-white p-5 text-sm font-medium md:hidden">
          <a href="#why" onClick={() => setMenuOpen(false)}>
            Why ODORAMALL
          </a>
          <a href="#membership" onClick={() => setMenuOpen(false)}>
            Membership
          </a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <button
            className="w-fit rounded-full bg-[#6d28d9] px-5 py-3 text-white"
            onClick={() => openDialog("vendor")}
          >
            Become a vendor
          </button>
        </nav>
      )}

      <section
        id="top"
        className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-24 pt-14 lg:grid-cols-[1.08fr_.92fr] lg:px-10 lg:pb-32 lg:pt-20"
      >
        <div className="relative z-10 max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#f3e6fb] px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-[#7c1fa2]">
            <span className="size-2 rounded-full bg-[#d946ef]" /> Nigeria&apos;s
            growing marketplace
          </p>
          <h1 className="text-5xl font-extrabold leading-[.98] tracking-[-.065em] text-[#1e1329] sm:text-6xl lg:text-7xl">
            Your business deserves a{" "}
            <span className="bg-gradient-to-r from-[#7c1fa2] to-[#d946ef] bg-clip-text text-transparent">
              bigger market.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#675a76]">
            ODORAMALL brings trusted Nigerian sellers and ready-to-buy customers
            together in one simple marketplace.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => openDialog("vendor")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6d28d9] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_28px_rgba(124,31,162,.22)] transition-colors hover:bg-[#5b21b6]"
            >
              Start selling <ArrowRight size={17} />
            </button>
            <button
              onClick={() => openDialog("shopper")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ddd0ea] bg-white px-6 py-4 text-sm font-bold transition-colors hover:border-[#7c1fa2]"
            >
              Explore the marketplace <Search size={17} />
            </button>
          </div>
          <div className="mt-11 flex items-center gap-4 text-sm text-[#6f6079]">
            <div className="flex -space-x-2">
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#faf7fd] bg-[#a21caf] text-[10px] font-bold text-white">
                A
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#faf7fd] bg-[#7c3aed] text-[10px] font-bold text-white">
                S
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#faf7fd] bg-[#d946ef] text-[10px] font-bold text-white">
                K
              </span>
            </div>
            <span>
              <b className="text-[#1e1329]">Built for sellers</b> ready to grow
            </span>
          </div>
        </div>
        <div className="relative min-h-[420px] lg:min-h-[510px]">
          <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-[#e6d8f5]" />
          <div className="absolute inset-4 overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#5b21b6] to-[#86198f] p-6 sm:p-9">
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-semibold">
                ODORAMALL seller space
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
                Open for business
              </span>
            </div>
            <div className="absolute left-10 top-28 rounded-2xl bg-white p-4 shadow-lg">
              <ShoppingBag className="mb-2 text-[#c026d3]" size={21} />
              <p className="text-xs font-bold text-[#1e1329]">Sell simply</p>
              <p className="text-[11px] text-[#7a6c86]">List. Connect. Grow.</p>
            </div>
            <div className="absolute bottom-7 left-6 right-6 rounded-2xl bg-[#fdfaff] p-5 shadow-2xl sm:left-9 sm:right-9 sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.13em] text-[#7a6c86]">
                    Your shop, online
                  </p>
                  <p className="mt-2 text-xl font-extrabold tracking-[-.04em]">
                    Ready for more customers.
                  </p>
                </div>
                <Store className="text-[#7c1fa2]" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="h-16 rounded-xl bg-[#e9d5ff]" />
                <div className="h-16 rounded-xl bg-[#d8b4fe]" />
                <div className="h-16 rounded-xl bg-[#f0abfc]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="border-y border-[#e6dcef] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7c1fa2]">
              A better way to trade
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
              Everything you need to grow, without the hard part.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              [
                "01",
                "A home for your business",
                "Create a trusted presence where customers can find and buy from you."
              ],
              [
                "02",
                "Built-in trust",
                "Verified vendors and a clear shopping experience help customers buy with confidence."
              ],
              [
                "03",
                "A market that moves",
                "Reach new customers, manage orders, and keep your business moving forward."
              ]
            ].map(([number, title, copy]) => (
              <article key={number} className="rounded-2xl bg-[#f8f4fb] p-7">
                <span className="text-sm font-black text-[#c026d3]">
                  {number}
                </span>
                <h3 className="mt-10 text-xl font-bold tracking-[-.03em]">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-[#6f6079]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="membership"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="rounded-[2rem] bg-gradient-to-br from-[#3b0764] to-[#581c87] px-7 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_.95fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#d8b4fe]">
                Vendor membership
              </p>
              <h2 className="mt-3 max-w-xl text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
                Join the market. Let your business be seen.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-8 text-[#ddd0ea]">
                Start with a simple monthly membership built for ambitious local
                businesses.
              </p>
              <button
                onClick={() => openDialog("vendor")}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#f0abfc] px-6 py-4 text-sm font-bold text-[#3b0764] transition-colors hover:bg-[#f5c4fb]"
              >
                Apply to become a vendor <ArrowRight size={17} />
              </button>
            </div>
            <div className="rounded-2xl bg-white/10 p-6">
              <p className="text-sm font-semibold">Membership includes</p>
              <ul className="mt-5 space-y-4">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex gap-3 text-sm leading-6 text-[#ecdcf7]"
                  >
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#d8b4fe] text-[#3b0764]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/15 pt-5 text-sm text-[#cbb3dc]">
                Transparent monthly pricing will be confirmed before your shop
                goes live.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="bg-[#f5eefb] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7c1fa2]">
                Simple from day one
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
                How it works
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#6f6079]">
              No complicated setup. We guide you through every step.
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ["Apply", "Tell us about your business and what you sell."],
              [
                "Get verified",
                "Our team reviews your profile to keep the market trusted."
              ],
              [
                "Start selling",
                "Set up your shop and meet your next customers."
              ]
            ].map(([title, copy], index) => (
              <div
                key={title}
                className="relative border-t border-[#d6c3e6] pt-6"
              >
                <span className="absolute -top-4 right-0 grid size-8 place-items-center rounded-full bg-[#7c1fa2] text-xs font-bold text-white">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 max-w-xs leading-7 text-[#6f6079]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <ShieldCheck className="mx-auto text-[#7c1fa2]" size={30} />
        <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
          A marketplace people can trust.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#6f6079]">
          Whether you are shopping or selling, ODORAMALL is building a safer,
          simpler way to do business online.
        </p>
        <button
          onClick={() => openDialog("shopper")}
          className="mt-8 rounded-full bg-[#6d28d9] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#5b21b6]"
        >
          Create your free account
        </button>
      </section>
      <footer className="bg-[#2a0e47] px-6 py-10 text-[#c9b3dc]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row sm:items-end lg:px-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <Image src="/logo.png" alt="ODORAMALL" width={32} height={32} />
              <span className="font-bold tracking-tighter">ODORAMALL</span>
            </div>
            <p className="mt-4 text-sm">The market is waiting for you.</p>
          </div>
          <a
            className="rounded-full border border-white/15 p-2.5 transition-colors hover:border-white/30"
            href="#top"
            aria-label="ODORAMALL"
          >
            <Globe2 size={17} />
          </a>
        </div>
      </footer>
      {dialog && <AuthDialog type={dialog} onClose={() => setDialog(null)} />}
    </main>
  );
}
