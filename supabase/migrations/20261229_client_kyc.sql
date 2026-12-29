-- KARDB private client KYC storage.
-- Run this migration in the Supabase SQL Editor before enabling the form.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'client-kyc-documents',
  'client-kyc-documents',
  false,
  5242880,
  array['application/pdf', 'image/jpeg', 'image/png']
)
on conflict (id) do update
set public = false,
    file_size_limit = 5242880,
    allowed_mime_types = array['application/pdf', 'image/jpeg', 'image/png'];

create table if not exists public.client_kyc_submissions (
  id uuid primary key,
  created_at timestamptz not null default now(),
  full_name text not null,
  pan_number text not null,
  date_of_birth date not null,
  father_spouse_name text not null,
  gender text not null,
  marital_status text not null,
  residential_status text not null,
  mobile_number text not null,
  email text not null,
  address text not null,
  city text not null,
  state_ut text not null,
  pin_code text not null,
  occupation text not null,
  annual_income_range text not null,
  pep_status text not null check (pep_status in ('not_pep', 'pep_or_related')),
  interested_service text not null,
  address_proof_type text not null,
  kra_ckyc_consent boolean not null check (kra_ckyc_consent = true),
  mitc_onboarding_consent boolean not null check (mitc_onboarding_consent = true),
  pan_document_path text not null,
  address_document_path text not null,
  status text not null default 'received'
);

alter table public.client_kyc_submissions enable row level security;

revoke all on public.client_kyc_submissions from anon, authenticated;
grant select on public.client_kyc_submissions to authenticated;

drop policy if exists "KYC submissions visible only to authorised KARDB inboxes"
on public.client_kyc_submissions;

create policy "KYC submissions visible only to authorised KARDB inboxes"
on public.client_kyc_submissions
for select
to authenticated
using (
  lower(coalesce(auth.jwt() ->> 'email', '')) in (
    'emailtodeep@gmail.com',
    'kardb.research@gmail.com'
  )
);

drop policy if exists "KYC documents visible only to authorised KARDB inboxes"
on storage.objects;

create policy "KYC documents visible only to authorised KARDB inboxes"
on storage.objects
for select
to authenticated
using (
  bucket_id = 'client-kyc-documents'
  and lower(coalesce(auth.jwt() ->> 'email', '')) in (
    'emailtodeep@gmail.com',
    'kardb.research@gmail.com'
  )
);

-- No public/anon read, insert, update or delete policy is created.
-- The server route uses SUPABASE_SERVICE_ROLE_KEY to write files and rows.
