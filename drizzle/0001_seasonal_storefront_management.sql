CREATE TABLE IF NOT EXISTS seasonal_storefront_revisions (
  id uuid PRIMARY KEY,
  status text NOT NULL CHECK (status IN ('draft','published','archived')),
  theme_id text NOT NULL,
  config jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz,
  restored_from_id uuid REFERENCES seasonal_storefront_revisions(id)
);
CREATE INDEX IF NOT EXISTS seasonal_storefront_revisions_status_idx ON seasonal_storefront_revisions(status, published_at DESC);

CREATE TABLE IF NOT EXISTS seasonal_products (
  id uuid PRIMARY KEY,
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  description text NOT NULL,
  season_id text NOT NULL,
  collection_name text NOT NULL,
  status text NOT NULL CHECK (status IN ('draft','published','archived')) DEFAULT 'draft',
  featured boolean NOT NULL DEFAULT false,
  sku text UNIQUE,
  price_cents integer CHECK (price_cents IS NULL OR price_cents >= 0),
  inventory_quantity integer CHECK (inventory_quantity IS NULL OR inventory_quantity >= 0),
  personalization_enabled boolean NOT NULL DEFAULT false,
  seo_title text,
  seo_description text,
  public_image_url text,
  public_image_pathname text,
  private_artwork_pathname text,
  private_artwork_store_id text,
  created_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  published_at timestamptz
);
CREATE INDEX IF NOT EXISTS seasonal_products_discovery_idx ON seasonal_products(season_id, status, featured);

CREATE TABLE IF NOT EXISTS seasonal_product_formats (
  id uuid PRIMARY KEY,
  product_id uuid NOT NULL REFERENCES seasonal_products(id) ON DELETE CASCADE,
  format_type text NOT NULL CHECK (format_type IN ('individual-magnet','single-panel','three-panel','four-panel','nine-panel','custom','personalized-mural')),
  label text NOT NULL,
  dimensions text,
  panel_count integer CHECK (panel_count IS NULL OR panel_count > 0),
  sku_suffix text,
  price_cents integer CHECK (price_cents IS NULL OR price_cents >= 0),
  inventory_quantity integer CHECK (inventory_quantity IS NULL OR inventory_quantity >= 0),
  enabled boolean NOT NULL DEFAULT false
);
CREATE TABLE IF NOT EXISTS seasonal_product_media (
  id uuid PRIMARY KEY,
  product_id uuid NOT NULL REFERENCES seasonal_products(id) ON DELETE CASCADE,
  kind text NOT NULL CHECK (kind IN ('public-image','private-artwork')),
  url text,
  pathname text NOT NULL,
  store_id text,
  alt_text text,
  position integer NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS seasonal_admin_audit_log (
  id uuid PRIMARY KEY,
  actor text NOT NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
