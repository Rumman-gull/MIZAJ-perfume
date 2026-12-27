-- Run this in the Supabase SQL Editor. It is read-only and does not change the database.
\pset pager off

select
  table_schema,
  table_name,
  column_name,
  data_type,
  udt_name,
  is_nullable,
  column_default,
  ordinal_position
from information_schema.columns
where table_schema in ('public')
  and table_name in (
    'categories','products','product_variants','collections','product_collections',
    'fragrance_notes','product_notes','profiles','addresses','wishlists','wishlist_items',
    'orders','order_items','order_status_history','contact_messages',
    'newsletter_subscribers','journal_articles','site_settings','user_roles',
    'public_product_variants'
  )
order by table_schema, table_name, ordinal_position;

select
  tc.table_name,
  kcu.column_name,
  ccu.table_name as foreign_table_name,
  ccu.column_name as foreign_column_name,
  tc.constraint_name
from information_schema.table_constraints tc
join information_schema.key_column_usage kcu
  on tc.constraint_name = kcu.constraint_name
 and tc.table_schema = kcu.table_schema
join information_schema.constraint_column_usage ccu
  on ccu.constraint_name = tc.constraint_name
 and ccu.table_schema = tc.table_schema
where tc.table_schema = 'public'
  and tc.constraint_type in ('PRIMARY KEY','UNIQUE','FOREIGN KEY')
order by tc.table_name, tc.constraint_type, kcu.ordinal_position;

select
  table_schema,
  table_name,
  view_definition
from information_schema.views
where table_schema = 'public';

select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;
