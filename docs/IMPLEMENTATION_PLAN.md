# Implementation Plan

## Goal

Build a Vercel-hosted Next.js site with:

- a public marketing/catalog experience
- a protected admin area
- Supabase as the source of truth for inventory, auth, storage, and permissions

## Delivery Phases

### Phase 1: Public Site Foundation

- Finish the core public pages:
  - `/`
  - `/inventario`
  - future routes for about, branches, contact, and category views
- Replace repeated page-local data with shared content modules
- Keep public inventory read-only and optimized for browsing and lead capture

### Phase 2: Supabase Integration

- Create Supabase project and configure environment variables
- Run `supabase/schema.sql`
- Add seed data for branches, categories, brands, and sample inventory
- Replace local inventory mocks with database queries
- Add Storage bucket for inventory images

### Phase 3: Admin Experience

- Add `/admin/login`
- Protect `/admin` routes with authenticated sessions
- Add role-aware navigation and page access
- Build inventory list/create/edit flows
- Add branch assignment, publish state, and stock movement updates

### Phase 4: Operations and Polish

- CSV import/export
- audit history
- low-stock alerts
- product image management
- inquiry management tied to inventory items
- analytics for viewed and requested products

## Recommended Route Map

- `/`
- `/inventario`
- `/inventario/[slug]`
- `/admin`
- `/admin/inventario`
- `/admin/inventario/nuevo`
- `/admin/inventario/[id]`
- `/admin/movimientos`
- `/admin/usuarios`

## Data Flow

Public side:

- fetch only published inventory
- show stock summaries and branch availability
- allow contact/WhatsApp inquiries

Admin side:

- authenticate with Supabase Auth
- query and mutate inventory through secure server-side actions or route handlers
- log stock changes into movement history

## Security Principles

- Enable RLS on every inventory-related table
- Never expose the service role key to the browser
- Keep writes server-side
- Restrict admin pages by session and role
- Track sensitive changes with timestamps and actor ids

## Repo Notes

- `lib/site-content.js` contains shared public/admin navigation and homepage content
- `lib/inventory-data.js` currently holds mock inventory plus admin summary placeholders
- `app/admin/*` is the starter admin route space
- `lib/supabase/*` contains starter browser/server client helpers
- `supabase/schema.sql` is the initial schema and policy draft
