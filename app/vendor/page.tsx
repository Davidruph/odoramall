import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { VendorOnboarding } from "@/components/vendor-onboarding";

export default async function VendorPage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) redirect("/?signin=vendor");

  const { data: profile } = await supabase
    .from("profiles")
    .select(
      "full_name, business_name, business_category, business_phone, business_address, business_description, registration_number, account_name, bank_name, account_number, shop_slug, delivery_areas, onboarding_complete"
    )
    .eq("id", user.id)
    .single();

  return (
    <main className="min-h-screen bg-[#f5f8f3] px-6 py-12 text-[#17241b]">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-bold text-[#176b45]">
          ← ODORAMALL
        </Link>
        <p className="mt-14 text-xs font-bold uppercase tracking-[.16em] text-[#176b45]">
          Vendor onboarding
        </p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-[-.055em]">
          Welcome{profile?.full_name ? `, ${profile.full_name}` : ""}.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-[#627064]">
          Let&apos;s finish setting up {profile?.business_name || "your"} shop
          so customers can discover it on ODORAMALL.
        </p>
        <VendorOnboarding
          initialProfile={
            profile ?? {
              business_name: null,
              business_category: null,
              business_phone: null,
              business_address: null,
              business_description: null,
              registration_number: null,
              account_name: null,
              bank_name: null,
              account_number: null,
              shop_slug: null,
              delivery_areas: null,
              onboarding_complete: false
            }
          }
        />
      </div>
    </main>
  );
}
