CREATE TABLE public.demo_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  agency_name text NOT NULL,
  role text NOT NULL,
  broker_count text NOT NULL,
  current_process text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.demo_requests TO service_role;
ALTER TABLE public.demo_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX demo_requests_created_at_idx ON public.demo_requests (created_at DESC);