insert into public.branches (name, slug, country, city, whatsapp)
values
  ('Central Guatemala', 'central-guatemala', 'Guatemala', 'Ciudad de Guatemala', '+50200000000'),
  ('Zapote', 'zapote', 'Guatemala', 'Ciudad de Guatemala', '+50200000001'),
  ('San Salvador', 'san-salvador', 'El Salvador', 'San Salvador', '+50300000000'),
  ('Nicaragua', 'nicaragua', 'Nicaragua', 'Managua', '+50500000000')
on conflict (slug) do nothing;

insert into public.categories (name, slug)
values
  ('Motores', 'motores'),
  ('Repuestos', 'repuestos'),
  ('Accesorios', 'accesorios'),
  ('Transmision', 'transmision')
on conflict (slug) do nothing;

insert into public.brands (name, slug)
values
  ('Detroit Diesel', 'detroit-diesel'),
  ('Freightliner', 'freightliner'),
  ('Cummins', 'cummins'),
  ('Eaton', 'eaton'),
  ('Universal', 'universal')
on conflict (slug) do nothing;
