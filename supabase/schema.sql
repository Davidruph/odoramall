-- Run this once in the Supabase SQL Editor before enabling signups.
create type public.user_role as enum ('shopper', 'vendor', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  business_name text,
  business_category text,
  business_phone text,
  business_address text,
  business_description text,
  registration_number text,
  account_name text,
  bank_name text,
  account_number text,
  shop_slug text unique,
  delivery_areas text,
  role public.user_role not null default 'shopper',
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy "Users can view their own profile" on public.profiles for select using ((select auth.uid()) = id);
create policy "Users can update their own profile" on public.profiles for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, business_name, role)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'business_name',
    coalesce((new.raw_user_meta_data ->> 'role')::public.user_role, 'shopper')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
