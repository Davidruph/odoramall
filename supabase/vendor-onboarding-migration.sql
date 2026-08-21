-- Run this only if you already ran schema.sql before the vendor onboarding fields were added.
alter table public.profiles
  add column if not exists business_category text,
  add column if not exists business_phone text,
  add column if not exists business_address text,
  add column if not exists business_description text,
  add column if not exists registration_number text,
  add column if not exists account_name text,
  add column if not exists bank_name text,
  add column if not exists account_number text,
  add column if not exists shop_slug text unique,
  add column if not exists delivery_areas text;
