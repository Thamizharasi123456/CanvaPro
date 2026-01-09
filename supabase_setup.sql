-- Copy and paste this into the Supabase SQL Editor to create the required table

-- 1. Create the orders table
create table public.orders (
  id uuid not null default gen_random_uuid(),
  created_at timestamp with time zone not null default now(),
  payment_id text,
  name text,
  email text,
  plan text,
  amount numeric,
  status text,
  constraint orders_pkey primary key (id)
);

-- 2. Enable Row Level Security (RLS) is good practice
alter table public.orders enable row level security;

-- 3. Create a policy to allow anyone (anonymous users) to insert a new order
-- This is necessary because users are not logged in when they checkout
create policy "Enable insert for all users" 
on "public"."orders" 
as permissive 
for insert 
to public 
with check (true);

-- Optional: Allow reading if needed (usually better to keep private)
-- create policy "Enable read access for all users" on "public"."orders" for select using (true);
