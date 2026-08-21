import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/");
  return <main className="grid min-h-screen place-items-center bg-[#f5f8f3] px-6 text-center text-[#17241b]"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#176b45]">ODORAMALL account</p><h1 className="mt-3 text-4xl font-extrabold tracking-[-.055em]">You&apos;re signed in.</h1><p className="mt-4 text-[#627064]">Welcome to ODORAMALL, {user.email}.</p><Link className="mt-7 inline-block rounded-full bg-[#176b45] px-5 py-3 text-sm font-bold text-white" href="/">Explore ODORAMALL</Link></div></main>;
}
