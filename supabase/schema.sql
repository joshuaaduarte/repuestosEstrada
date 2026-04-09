create extension if not exists "pgcrypto";

create type public.inventory_condition as enum (
  'Disponible',
  'Stock bajo',
  'Por ingresar',
  'Agotado'
);

create type public.inventory_status as enum (
  'draft',
  'active',
  'archived'
);

create type public.movement_type as enum (
  'in',
  'out',
  'adjustment'
);

create type public.app_role as enum (
  'admin',
  'manager',
  'viewer'
);

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text unique,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, role)
);

create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  country text not null,
  city text,
  address text,
  whatsapp text,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  sku text not null unique,
  name text not null,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  brand_id uuid references public.brands(id) on delete set null,
  branch_id uuid references public.branches(id) on delete set null,
  condition public.inventory_condition not null default 'Disponible',
  status public.inventory_status not null default 'draft',
  quantity integer not null default 0 check (quantity >= 0),
  price numeric(12,2),
  is_featured boolean not null default false,
  is_public boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.inventory_images (
  id uuid primary key default gen_random_uuid(),
  inventory_item_id uuid not null references public.inventory_items(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.inventory_movements (
  id uuid primary key default gen_random_uuid(),
  inventory_item_id uuid not null references public.inventory_items(id) on delete cascade,
  movement_type public.movement_type not null,
  quantity integer not null,
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  inventory_item_id uuid references public.inventory_items(id) on delete set null,
  name text not null,
  phone text,
  email text,
  message text,
  source text default 'website',
  created_at timestamptz not null default timezone('utc', now())
);

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.handle_updated_at();

create trigger branches_set_updated_at
before update on public.branches
for each row
execute function public.handle_updated_at();

create trigger categories_set_updated_at
before update on public.categories
for each row
execute function public.handle_updated_at();

create trigger brands_set_updated_at
before update on public.brands
for each row
execute function public.handle_updated_at();

create trigger inventory_items_set_updated_at
before update on public.inventory_items
for each row
execute function public.handle_updated_at();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.branches enable row level security;
alter table public.categories enable row level security;
alter table public.brands enable row level security;
alter table public.inventory_items enable row level security;
alter table public.inventory_images enable row level security;
alter table public.inventory_movements enable row level security;
alter table public.inquiries enable row level security;

create or replace function public.has_role(check_role public.app_role)
returns boolean
language sql
stable
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = check_role
  );
$$;

create policy "public can read active branches"
on public.branches
for select
using (is_active = true);

create policy "public can read categories"
on public.categories
for select
using (true);

create policy "public can read brands"
on public.brands
for select
using (true);

create policy "public can read published inventory"
on public.inventory_items
for select
using (is_public = true and status = 'active');

create policy "public can read published inventory images"
on public.inventory_images
for select
using (
  exists (
    select 1
    from public.inventory_items
    where inventory_items.id = inventory_images.inventory_item_id
      and inventory_items.is_public = true
      and inventory_items.status = 'active'
  )
);

create policy "public can create inquiries"
on public.inquiries
for insert
with check (true);

create policy "staff can read profiles"
on public.profiles
for select
using (auth.uid() = id or public.has_role('admin') or public.has_role('manager'));

create policy "staff can read roles"
on public.user_roles
for select
using (public.has_role('admin') or public.has_role('manager'));

create policy "staff manage branches"
on public.branches
for all
using (public.has_role('admin') or public.has_role('manager'))
with check (public.has_role('admin') or public.has_role('manager'));

create policy "staff manage categories"
on public.categories
for all
using (public.has_role('admin') or public.has_role('manager'))
with check (public.has_role('admin') or public.has_role('manager'));

create policy "staff manage brands"
on public.brands
for all
using (public.has_role('admin') or public.has_role('manager'))
with check (public.has_role('admin') or public.has_role('manager'));

create policy "staff read inventory"
on public.inventory_items
for select
using (public.has_role('admin') or public.has_role('manager') or public.has_role('viewer'));

create policy "staff write inventory"
on public.inventory_items
for all
using (public.has_role('admin') or public.has_role('manager'))
with check (public.has_role('admin') or public.has_role('manager'));

create policy "staff read inventory images"
on public.inventory_images
for select
using (public.has_role('admin') or public.has_role('manager') or public.has_role('viewer'));

create policy "staff write inventory images"
on public.inventory_images
for all
using (public.has_role('admin') or public.has_role('manager'))
with check (public.has_role('admin') or public.has_role('manager'));

create policy "staff read movements"
on public.inventory_movements
for select
using (public.has_role('admin') or public.has_role('manager') or public.has_role('viewer'));

create policy "staff write movements"
on public.inventory_movements
for all
using (public.has_role('admin') or public.has_role('manager'))
with check (public.has_role('admin') or public.has_role('manager'));

create policy "staff read inquiries"
on public.inquiries
for select
using (public.has_role('admin') or public.has_role('manager') or public.has_role('viewer'));
