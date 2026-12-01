import { fail, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { put } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { withDatabaseClient, withDatabaseTransaction } from '$lib/server/db';
const s = (f: FormData, k: string, n = 500) =>
	String(f.get(k) ?? '')
		.trim()
		.slice(0, n);
const money = (v: string) => (v === '' ? null : Math.round(Number(v) * 100));
const count = (v: string) => (v === '' ? null : Number(v));
export const load: PageServerLoad = async () => {
	try {
		return {
			products: await withDatabaseClient(
				async (c) =>
					(
						await c.query(
							'SELECT id,name,slug,status,sku,price_cents,inventory_quantity,public_image_url,created_at FROM seasonal_products ORDER BY created_at DESC'
						)
					).rows
			)
		};
	} catch {
		return { products: [] };
	}
};
async function upload(file: File, access: 'public' | 'private', folder: string) {
	if (!file.type.startsWith('image/') || file.size > 8_000_000)
		throw new Error('Images must be under 8MB.');
	return put(`seasonal/${folder}/${Date.now()}-${file.name.replace(/[^a-z0-9._-]/gi, '-')}`, file, {
		access,
		addRandomSuffix: true,
		contentType: file.type
	});
}
export const actions: Actions = {
	create: async ({ request }) => {
		try {
			const f = await request.formData(),
				name = s(f, 'name', 140),
				slug = s(f, 'slug', 100)
					.toLowerCase()
					.replace(/[^a-z0-9-]/g, '-'),
				description = s(f, 'description', 2000),
				sku = s(f, 'sku', 120),
				price = money(s(f, 'price', 20)),
				inventory = count(s(f, 'inventory', 20));
			if (
				!name ||
				!slug ||
				!description ||
				!sku ||
				price === null ||
				price < 0 ||
				inventory === null ||
				inventory < 0
			)
				throw new Error(
					'Name, slug, description, SKU, non-negative price, and inventory are required.'
				);
			const publicFile = f.get('public_image'),
				privateFile = f.get('private_artwork');
			if (!(publicFile instanceof File) || !(privateFile instanceof File))
				throw new Error('A public listing image and private production artwork are required.');
			const [pub, priv] = await Promise.all([
				upload(publicFile, 'public', 'products'),
				upload(privateFile, 'private', 'production')
			]);
			const id = randomUUID();
			await withDatabaseTransaction(async (c) => {
				await c.query(
					'INSERT INTO seasonal_products (id,slug,name,description,season_id,collection_name,status,featured,sku,price_cents,inventory_quantity,personalization_enabled,seo_title,seo_description,public_image_url,public_image_pathname,private_artwork_pathname,private_artwork_store_id,created_by) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)',
					[
						id,
						slug,
						name,
						description,
						s(f, 'season_id', 30),
						s(f, 'collection_name', 100),
						'draft',
						f.get('featured') === 'true',
						sku,
						price,
						inventory,
						f.get('personalization') === 'true',
						s(f, 'seo_title', 160) || null,
						s(f, 'seo_description', 320) || null,
						pub.url,
						pub.pathname,
						priv.pathname,
						null,
						'admin-basic-auth'
					]
				);
				await c.query(
					'INSERT INTO seasonal_product_formats (id,product_id,format_type,label,dimensions,panel_count,enabled) VALUES ($1,$2,$3,$4,$5,$6,$7)',
					[
						randomUUID(),
						id,
						s(f, 'format_type', 40),
						s(f, 'format_label', 100),
						s(f, 'dimensions', 100) || null,
						count(s(f, 'panel_count', 10)),
						false
					]
				);
				await c.query(
					'INSERT INTO seasonal_admin_audit_log (id,actor,action,entity_type,entity_id) VALUES ($1,$2,$3,$4,$5)',
					[randomUUID(), 'admin-basic-auth', 'create-draft', 'seasonal-product', id]
				);
			});
			return { success: 'Draft product created. Review then publish.' };
		} catch (e) {
			return fail(400, { error: e instanceof Error ? e.message : 'Unable to create product.' });
		}
	},
	publish: async ({ request }) => {
		try {
			const id = s(await request.formData(), 'id', 80);
			await withDatabaseTransaction(async (c) => {
				const r = await c.query(
					'SELECT sku,price_cents,inventory_quantity,public_image_url,private_artwork_pathname FROM seasonal_products WHERE id=$1 FOR UPDATE',
					[id]
				);
				const p = r.rows[0];
				if (
					!p ||
					!p.sku ||
					p.price_cents === null ||
					p.inventory_quantity === null ||
					!p.public_image_url ||
					!p.private_artwork_pathname
				)
					throw new Error('Product is incomplete and cannot be published.');
				const formats = await c.query(
					'SELECT 1 FROM seasonal_product_formats WHERE product_id=$1',
					[id]
				);
				if (!formats.rows[0]) throw new Error('Add at least one product format.');
				await c.query(
					"UPDATE seasonal_products SET status='published', published_at=now(),updated_at=now() WHERE id=$1",
					[id]
				);
				await c.query(
					'INSERT INTO seasonal_admin_audit_log (id,actor,action,entity_type,entity_id) VALUES ($1,$2,$3,$4,$5)',
					[randomUUID(), 'admin-basic-auth', 'publish', 'seasonal-product', id]
				);
			});
			return { success: 'Product published.' };
		} catch (e) {
			return fail(400, { error: e instanceof Error ? e.message : 'Unable to publish.' });
		}
	}
};
