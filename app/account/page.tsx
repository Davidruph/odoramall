import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) redirect("/");
  return (
    <main className="grid min-h-screen place-items-center bg-[#f8f4fb] px-6 text-center text-[#1e1329]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[.16em] text-[#7c1fa2]">
          ODORAMALL account
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-.055em]">
          You&apos;re signed in.
        </h1>
        <p className="mt-4 text-[#6f6079]">
          Welcome to ODORAMALL, {user.email}.
        </p>
        <Link
          className="mt-7 inline-block rounded-full bg-[#6d28d9] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#5b21b6]"
          href="/"
        >
          Explore ODORAMALL
        </Link>
      </div>
    </main>
  );
}
