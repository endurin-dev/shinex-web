import { CATEGORIES, type Category } from "@/data/pricing";
import { initialGallery, type GalleryItem } from "@/data/gallery";
import { getPool, isDatabaseConfigured, query } from "@/lib/db";

export type AdminPackage = {
  id: number;
  category: Category;
  isActive: boolean;
  sortOrder: number;
};

export type QuoteRequest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  suburb: string;
  service: string;
  package_option: string;
  details: string;
  preferred_date: string | null;
  status: "new" | "in_progress" | "quoted" | "booked" | "closed";
  created_at: string;
};

export type BookingRequest = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  suburb: string;
  property_type: string;
  bedrooms: number | null;
  bathrooms: number | null;
  frequency: string;
  service_slug: string;
  service: string;
  package_option: string;
  preferred_date: string;
  time_preference: string;
  notes: string;
  status: "new" | "confirmed" | "completed" | "cancelled";
  email_status: "pending" | "sent" | "failed";
  created_at: string;
};

let seedPromise: Promise<void> | undefined;

async function seedInitialContent() {
  if (!isDatabaseConfigured()) return;
  if (seedPromise) return seedPromise;

  seedPromise = (async () => {
    const client = await getPool().connect();
    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock($1)", [527401]);
      const { rows } = await client.query<{ value: boolean }>(
        "SELECT value FROM site_settings WHERE key = 'initial_content_seeded'",
      );

      if (rows.length === 0) {
        for (const [index, item] of initialGallery.entries()) {
          await client.query(
            `INSERT INTO gallery_items (title, before_image, after_image, sort_order)
             VALUES ($1, $2, $3, $4)`,
            [item.title, item.before, item.after, index],
          );
        }

        await client.query(
          `INSERT INTO site_settings (key, value)
           VALUES ('initial_content_seeded', 'true'::jsonb)`,
        );
      }

      // Seed newly added categories even when initial content was seeded previously.
      for (const [index, category] of CATEGORIES.entries()) {
        await client.query(
          `INSERT INTO pricing_packages (slug, data, sort_order)
           VALUES ($1, $2::jsonb, $3)
           ON CONFLICT (slug) DO NOTHING`,
          [category.slug, JSON.stringify(category), index],
        );

        const legacyTitles: Record<string, string[]> = {
          "commercial-office-cleaning": ["Commercial & Office Cleaning"],
          "residential-house-cleaning": ["Residential House Cleaning"],
          "professional-window-cleaning": ["Professional Window Cleaning"],
          "deep-specialised-cleaning": ["Deep & Specialised Cleaning"],
        };
        if (legacyTitles[category.slug]) {
          await client.query(
            `UPDATE pricing_packages
             SET data = jsonb_set(
               jsonb_set(data, '{title}', ($2::jsonb -> 'title')),
               '{short}',
               ($2::jsonb -> 'short')
             )
             WHERE slug = $1
               AND data->>'title' = ANY($3::text[])`,
            [category.slug, JSON.stringify(category), legacyTitles[category.slug]],
          );
        }
        await client.query(
          `UPDATE pricing_packages
           SET data = data || jsonb_build_object('image', to_jsonb($2::text))
           WHERE slug = $1
             AND (data->>'image' IS NULL OR data->>'image' = '')`,
          [category.slug, category.image ?? "/images/services.webp"],
        );
      }

      await client.query("COMMIT");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  })().catch((error) => {
    seedPromise = undefined;
    throw error;
  });

  return seedPromise;
}

export async function getPublicPackages(): Promise<Category[]> {
  if (!isDatabaseConfigured()) return CATEGORIES;
  await seedInitialContent();
  const { rows } = await query<{ data: Category }>(
    `SELECT data FROM pricing_packages
     WHERE is_active = TRUE
     ORDER BY sort_order, id`,
  );
  return rows.map((row) => row.data);
}

export async function getAdminPackages(): Promise<AdminPackage[]> {
  await seedInitialContent();
  const { rows } = await query<{
    id: number;
    data: Category;
    is_active: boolean;
    sort_order: number;
  }>(
    `SELECT id, data, is_active, sort_order FROM pricing_packages
     ORDER BY sort_order, id`,
  );
  return rows.map((row) => ({
    id: row.id,
    category: row.data,
    isActive: row.is_active,
    sortOrder: row.sort_order,
  }));
}

async function readGallery(): Promise<GalleryItem[]> {
  const { rows } = await query<{
    id: number;
    title: string;
    before_image: string;
    after_image: string;
  }>(
    `SELECT id, title, before_image, after_image FROM gallery_items
     ORDER BY sort_order, id`,
  );
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    before: row.before_image,
    after: row.after_image,
  }));
}

export async function getPublicGallery(): Promise<GalleryItem[]> {
  if (!isDatabaseConfigured()) return initialGallery;
  await seedInitialContent();
  const items = await readGallery();
  return items.filter(
    (item) =>
      !item.before.startsWith("https://images.unsplash.com/") &&
      !item.after.startsWith("https://images.unsplash.com/"),
  );
}

export async function getAdminGallery(): Promise<GalleryItem[]> {
  await seedInitialContent();
  return readGallery();
}

export async function getQuoteRequests(): Promise<QuoteRequest[]> {
  const { rows } = await query<QuoteRequest>(
    `SELECT id, name, email, phone, suburb, service, package_option, details,
            preferred_date::text, status, created_at::text
     FROM quote_requests ORDER BY created_at DESC LIMIT 500`,
  );
  return rows;
}

export async function getBookings(): Promise<BookingRequest[]> {
  const { rows } = await query<BookingRequest>(
    `SELECT id, name, email, phone, address, suburb, property_type, bedrooms,
            bathrooms, frequency, service_slug, service, package_option,
            preferred_date::text, time_preference, notes, status, email_status,
            created_at::text
     FROM bookings ORDER BY created_at DESC LIMIT 500`,
  );
  return rows;
}
