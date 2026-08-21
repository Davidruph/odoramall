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
    <main className="min-h-screen overflow-hidden bg-[#fbfaf7] text-[#17241b]">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a className="flex items-center gap-2.5" href="#top">
          <span className="grid size-9 place-items-center rounded-xl bg-[#176b45] text-lg font-black text-white">
            O
          </span>
          <span className="text-xl font-extrabold tracking-[-0.06em]">
            ODORA<span className="font-medium">MALL</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-[#526055] md:flex">
          <a href="#why">Why ODORAMALL</a>
          <a href="#membership">Membership</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <button
            onClick={() => openDialog("shopper")}
            className="text-sm font-semibold"
          >
            Sign in
          </button>
          <button
            onClick={() => openDialog("vendor")}
            className="rounded-full bg-[#176b45] px-5 py-3 text-sm font-semibold text-white hover:bg-[#115437]"
          >
            Become a vendor
          </button>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid size-10 place-items-center rounded-full border border-[#dce1da] md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={19} /> : <Menu size={20} />}
        </button>
      </header>
      {menuOpen && (
        <nav className="mx-6 mb-5 grid gap-4 rounded-2xl border border-[#e3e7e0] bg-white p-5 text-sm font-medium md:hidden">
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
            className="w-fit rounded-full bg-[#176b45] px-5 py-3 text-white"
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
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#e5f1e8] px-4 py-2 text-xs font-bold uppercase tracking-[.14em] text-[#176b45]">
            <span className="size-2 rounded-full bg-[#da793c]" /> Nigeria&apos;s
            growing marketplace
          </p>
          <h1 className="text-5xl font-extrabold leading-[.98] tracking-[-.065em] text-[#16251a] sm:text-6xl lg:text-7xl">
            Your business deserves a{" "}
            <span className="text-[#176b45]">bigger market.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#576459]">
            ODORAMALL brings trusted Nigerian sellers and ready-to-buy customers
            together in one simple marketplace.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => openDialog("vendor")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#176b45] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_28px_rgba(23,107,69,.18)] hover:bg-[#115437]"
            >
              Start selling <ArrowRight size={17} />
            </button>
            <button
              onClick={() => openDialog("shopper")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#ccd5cb] bg-white px-6 py-4 text-sm font-bold hover:border-[#176b45]"
            >
              Explore the marketplace <Search size={17} />
            </button>
          </div>
          <div className="mt-11 flex items-center gap-4 text-sm text-[#627064]">
            <div className="flex -space-x-2">
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#fbfaf7] bg-[#d68a58] text-[10px] font-bold text-white">
                A
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#fbfaf7] bg-[#5b8e78] text-[10px] font-bold text-white">
                S
              </span>
              <span className="grid size-8 place-items-center rounded-full border-2 border-[#fbfaf7] bg-[#e0b35f] text-[10px] font-bold text-white">
                K
              </span>
            </div>
            <span>
              <b className="text-[#17241b]">Built for sellers</b> ready to grow
            </span>
          </div>
        </div>
        <div className="relative min-h-[420px] lg:min-h-[510px]">
          <div className="absolute inset-0 rotate-3 rounded-[2.5rem] bg-[#dbece0]" />
          <div className="absolute inset-4 overflow-hidden rounded-[2rem] bg-[#1e714b] p-6 sm:p-9">
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-semibold">
                ODORAMALL seller space
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
                Open for business
              </span>
            </div>
            <div className="absolute left-10 top-28 rounded-2xl bg-white p-4 shadow-lg">
              <ShoppingBag className="mb-2 text-[#da793c]" size={21} />
              <p className="text-xs font-bold text-[#17241b]">Sell simply</p>
              <p className="text-[11px] text-[#718074]">List. Connect. Grow.</p>
            </div>
            <div className="absolute bottom-7 left-6 right-6 rounded-2xl bg-[#fffdf9] p-5 shadow-2xl sm:left-9 sm:right-9 sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.13em] text-[#7b897d]">
                    Your shop, online
                  </p>
                  <p className="mt-2 text-xl font-extrabold tracking-[-.04em]">
                    Ready for more customers.
                  </p>
                </div>
                <Store className="text-[#176b45]" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                <div className="h-16 rounded-xl bg-[#f0d2b7]" />
                <div className="h-16 rounded-xl bg-[#bdd8c5]" />
                <div className="h-16 rounded-xl bg-[#e9d993]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="border-y border-[#e0e5df] bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#176b45]">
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
              <article key={number} className="rounded-2xl bg-[#f5f6f2] p-7">
                <span className="text-sm font-black text-[#da793c]">
                  {number}
                </span>
                <h3 className="mt-10 text-xl font-bold tracking-[-.03em]">
                  {title}
                </h3>
                <p className="mt-3 leading-7 text-[#667267]">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        id="membership"
        className="mx-auto max-w-7xl px-6 py-24 lg:px-10"
      >
        <div className="rounded-[2rem] bg-[#173c2b] px-7 py-10 text-white sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_.95fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#9fceb0]">
                Vendor membership
              </p>
              <h2 className="mt-3 max-w-xl text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
                Join the market. Let your business be seen.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-8 text-[#c5d7ca]">
                Start with a simple monthly membership built for ambitious local
                businesses.
              </p>
              <button
                onClick={() => openDialog("vendor")}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e8a06f] px-6 py-4 text-sm font-bold text-[#203b2b]"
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
                    className="flex gap-3 text-sm leading-6 text-[#e1eee3]"
                  >
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#83b794] text-[#173c2b]">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="mt-8 border-t border-white/15 pt-5 text-sm text-[#b5caba]">
                Transparent monthly pricing will be confirmed before your shop
                goes live.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="bg-[#e9f2ea] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#176b45]">
                Simple from day one
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
                How it works
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[#58695c]">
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
                className="relative border-t border-[#a9c4ae] pt-6"
              >
                <span className="absolute -top-4 right-0 grid size-8 place-items-center rounded-full bg-[#176b45] text-xs font-bold text-white">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 max-w-xs leading-7 text-[#5a6b5e]">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <ShieldCheck className="mx-auto text-[#176b45]" size={30} />
        <h2 className="mx-auto mt-5 max-w-2xl text-4xl font-extrabold tracking-[-.055em] sm:text-5xl">
          A marketplace people can trust.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-[#627064]">
          Whether you are shopping or selling, ODORAMALL is building a safer,
          simpler way to do business online.
        </p>
        <button
          onClick={() => openDialog("shopper")}
          className="mt-8 rounded-full bg-[#176b45] px-6 py-4 text-sm font-bold text-white"
        >
          Create your free account
        </button>
      </section>
      <footer className="bg-[#142c20] px-6 py-10 text-[#c2d1c5]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 sm:flex-row sm:items-end lg:px-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <span className="grid size-8 place-items-center rounded-lg bg-[#287950] font-black">
                O
              </span>
              <span className="font-bold tracking-[-.05em]">ODORAMALL</span>
            </div>
            <p className="mt-4 text-sm">The market is waiting for you.</p>
          </div>
          <a
            className="rounded-full border border-white/15 p-2.5"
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
