"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Profile = {
  business_name: string | null;
  business_category: string | null;
  business_phone: string | null;
  business_address: string | null;
  business_description: string | null;
  registration_number: string | null;
  account_name: string | null;
  bank_name: string | null;
  account_number: string | null;
  shop_slug: string | null;
  delivery_areas: string | null;
  onboarding_complete: boolean | null;
};

const labels = ["Business details", "Verification", "Storefront setup"];

export function VendorOnboarding({
  initialProfile
}: {
  initialProfile: Profile;
}) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState(initialProfile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    const formData = new FormData(event.currentTarget);

    const values = Object.fromEntries(
      Array.from(formData.entries()).map(([key, value]) => [
        key,
        value.toString()
      ])
    );

    const update =
      step === 0
        ? {
            business_name: values.business_name,
            business_category: values.business_category,
            business_phone: values.business_phone,
            business_address: values.business_address,
            business_description: values.business_description
          }
        : step === 1
          ? {
              registration_number: values.registration_number,
              account_name: values.account_name,
              bank_name: values.bank_name,
              account_number: values.account_number
            }
          : {
              shop_slug: values.shop_slug,
              delivery_areas: values.delivery_areas,
              onboarding_complete: true
            };
    const supabase = createClient();
    const { error: updateError } = await supabase
      .from("profiles")
      .update(update)
      .eq("id", (await supabase.auth.getUser()).data.user?.id ?? "");
    setSaving(false);
    if (updateError) {
      if (updateError.code === "23505") {
        setError(
          "That shop name is already taken. Please choose a different one."
        );
      } else {
        setError(updateError.message);
      }

      return;
    }
    setProfile({ ...profile, ...update });
    if (step < 2) setStep(step + 1);
  }

  if (profile.onboarding_complete)
    return (
      <div className="mt-10 rounded-3xl bg-white p-8 text-center shadow-sm">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#f3e6fb] text-[#7c1fa2]">
          <Check size={28} />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold">
          Your application is complete.
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-7 text-[#6f6079]">
          Thank you. Our team will review your vendor details and contact you
          when your shop is ready to go live.
        </p>
      </div>
    );

  const input =
    "mt-1.5 w-full rounded-xl border border-[#ded0ea] bg-white px-4 py-3 text-sm outline-none focus:border-[#7c1fa2]";
  return (
    <div className="mt-10 rounded-3xl bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-9 grid grid-cols-3 gap-2">
        {labels.map((label, index) => (
          <div key={label}>
            <div
              className={`h-1 rounded-full ${index <= step ? "bg-[#7c1fa2]" : "bg-[#e6dcef]"}`}
            />
            <p
              className={`mt-3 text-xs font-bold ${index === step ? "text-[#7c1fa2]" : "text-[#9186a0]"}`}
            >
              0{index + 1} <span className="hidden sm:inline">{label}</span>
            </p>
          </div>
        ))}
      </div>
      <form onSubmit={save} className="grid gap-5">
        {step === 0 && (
          <>
            <div>
              <label className="text-sm font-bold">Business name</label>
              <input
                required
                name="business_name"
                defaultValue={profile.business_name ?? ""}
                className={input}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-bold">Business category</label>
                <select
                  required
                  name="business_category"
                  defaultValue={profile.business_category ?? ""}
                  className={input}
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  <option>Fashion & beauty</option>
                  <option>Food & groceries</option>
                  <option>Electronics</option>
                  <option>Home & living</option>
                  <option>Health & wellness</option>
                  <option>Services</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-bold">Business phone</label>
                <input
                  required
                  name="business_phone"
                  type="tel"
                  defaultValue={profile.business_phone ?? ""}
                  placeholder="0800 000 0000"
                  className={input}
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-bold">Business address</label>
              <input
                required
                name="business_address"
                defaultValue={profile.business_address ?? ""}
                placeholder="Street, area, city and state"
                className={input}
              />
            </div>
            <div>
              <label className="text-sm font-bold">
                Tell customers about your business
              </label>
              <textarea
                required
                name="business_description"
                defaultValue={profile.business_description ?? ""}
                rows={4}
                className={input}
              />
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="rounded-xl bg-[#f8f4fb] p-4 text-sm leading-6 text-[#6f6079]">
              These details are reviewed privately by the ODORAMALL team before
              your shop goes live.
            </p>
            <div>
              <label className="text-sm font-bold">
                CAC / business registration number
              </label>
              <input
                required
                name="registration_number"
                defaultValue={profile.registration_number ?? ""}
                className={input}
              />
            </div>
            <div>
              <label className="text-sm font-bold">Account holder name</label>
              <input
                required
                name="account_name"
                defaultValue={profile.account_name ?? ""}
                className={input}
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-sm font-bold">Bank name</label>
                <input
                  required
                  name="bank_name"
                  defaultValue={profile.bank_name ?? ""}
                  className={input}
                />
              </div>
              <div>
                <label className="text-sm font-bold">Account number</label>
                <input
                  required
                  name="account_number"
                  inputMode="numeric"
                  minLength={10}
                  maxLength={10}
                  defaultValue={profile.account_number ?? ""}
                  className={input}
                />
              </div>
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div>
              <label className="text-sm font-bold">Your shop address</label>
              <div className="mt-1.5 flex overflow-hidden rounded-xl border border-[#ded0ea] focus-within:border-[#7c1fa2]">
                <span className="bg-[#f8f4fb] px-4 py-3 text-sm text-[#6f6079]">
                  odoramall.com/shop/
                </span>
                <input
                  required
                  name="shop_slug"
                  pattern="[a-z0-9-]+"
                  title="Use lowercase letters, numbers and hyphens only"
                  defaultValue={profile.shop_slug ?? ""}
                  placeholder="your-shop-name"
                  className="min-w-0 flex-1 px-3 text-sm outline-none"
                />
              </div>
              <p className="mt-2 text-xs text-[#6f6079]">
                Use lowercase letters, numbers and hyphens only.
              </p>
            </div>
            <div>
              <label className="text-sm font-bold">Where do you deliver?</label>
              <textarea
                required
                name="delivery_areas"
                defaultValue={profile.delivery_areas ?? ""}
                rows={4}
                placeholder="e.g. Abuja city centre, Wuse, Garki. Delivery fee varies by area."
                className={input}
              />
            </div>
            <p className="rounded-xl bg-[#f3e6fb] p-4 text-sm leading-6 text-[#6b21a8]">
              Once submitted, your application goes to the ODORAMALL team for
              review. You&apos;ll be contacted before your store is published.
            </p>
          </>
        )}
        {error && <p className="text-sm text-red-700">{error}</p>}
        <div className="mt-2 flex items-center justify-between gap-4">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#7c1fa2]"
            >
              <ArrowLeft size={16} />
              Back
            </button>
          ) : (
            <span />
          )}
          <button
            disabled={saving}
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#6d28d9] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#5b21b6] disabled:opacity-60"
          >
            {saving ? (
              <>
                <LoaderCircle className="animate-spin" size={16} />
                Saving…
              </>
            ) : step === 2 ? (
              "Submit for review"
            ) : (
              <>
                Save and continue <ArrowRight size={16} />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
