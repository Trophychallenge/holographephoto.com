import { randomUUID } from 'node:crypto';
import { withDatabaseClient, withDatabaseTransaction } from '$lib/server/db';
import { activeTheme, seasonalThemes, type SeasonId } from '$lib/seasonal/storefront';

export type StorefrontConfig = {
	themeId: SeasonId;
	announcement: string;
	headline: string;
	supportingCopy: string;
	heroImageUrl: string | null;
	effectsEnabled: boolean;
	featuredCollection: string;
};
export const fallbackConfig: StorefrontConfig = {
	themeId: activeTheme,
	announcement: seasonalThemes[activeTheme].announcement,
	headline: 'Make the Season Shine.',
	supportingCopy:
		'Transform your favorite memories into extraordinary holographic keepsakes, personalized Christmas gifts, and holiday décor that shines in a whole new light.',
	heroImageUrl: null,
	effectsEnabled: true,
	featuredCollection: 'christmas'
};
const themeIds = new Set(Object.keys(seasonalThemes));
const text = (value: unknown, max: number) =>
	typeof value === 'string' ? value.trim().slice(0, max) : '';
export function validateStorefront(input: Record<string, unknown>): StorefrontConfig {
	const themeId = text(input.themeId, 30) as SeasonId;
	if (!themeIds.has(themeId)) throw new Error('Select a valid theme.');
	const headline = text(input.headline, 120),
		supportingCopy = text(input.supportingCopy, 600),
		announcement = text(input.announcement, 220),
		featuredCollection = text(input.featuredCollection, 80);
	if (!headline || !supportingCopy || !announcement || !featuredCollection)
		throw new Error('Headline, supporting copy, announcement, and collection are required.');
	return {
		themeId,
		headline,
		supportingCopy,
		announcement,
		featuredCollection,
		effectsEnabled: input.effectsEnabled === true || input.effectsEnabled === 'true',
		heroImageUrl: text(input.heroImageUrl, 1000) || null
	};
}
async function audit(
	client: Parameters<Parameters<typeof withDatabaseTransaction>[0]>[0],
	actor: string,
	action: string,
	entityType: string,
	entityId?: string
) {
	await client.query(
		'INSERT INTO seasonal_admin_audit_log (id,actor,action,entity_type,entity_id) VALUES ($1,$2,$3,$4,$5)',
		[randomUUID(), actor, action, entityType, entityId ?? null]
	);
}
export async function publishedStorefront(): Promise<StorefrontConfig> {
	try {
		return await withDatabaseClient(async (client) => {
			const result = await client.query<{ config: StorefrontConfig }>(
				'SELECT config FROM seasonal_storefront_revisions WHERE status = $1 ORDER BY published_at DESC NULLS LAST, created_at DESC LIMIT 1',
				['published']
			);
			return result.rows[0]?.config ?? fallbackConfig;
		});
	} catch {
		return fallbackConfig;
	}
}
export async function saveStorefront(
	config: StorefrontConfig,
	actor: string,
	publish = false,
	restoredFrom?: string
) {
	return withDatabaseTransaction(async (client) => {
		if (publish)
			await client.query(
				"UPDATE seasonal_storefront_revisions SET status = 'archived' WHERE status = 'published'"
			);
		const id = randomUUID();
		await client.query(
			'INSERT INTO seasonal_storefront_revisions (id,status,theme_id,config,created_by,published_at,restored_from_id) VALUES ($1,$2,$3,$4::jsonb,$5,$6,$7)',
			[
				id,
				publish ? 'published' : 'draft',
				config.themeId,
				JSON.stringify(config),
				actor,
				publish ? new Date() : null,
				restoredFrom ?? null
			]
		);
		await audit(client, actor, publish ? 'publish' : 'save-draft', 'storefront-revision', id);
		return id;
	});
}
export async function storefrontRevisions() {
	try {
		return await withDatabaseClient(
			async (client) =>
				(
					await client.query<{
						id: string;
						status: string;
						theme_id: string;
						config: StorefrontConfig;
						created_at: string;
						published_at: string | null;
					}>(
						'SELECT id,status,theme_id,config,created_at,published_at FROM seasonal_storefront_revisions ORDER BY created_at DESC LIMIT 30'
					)
				).rows
		);
	} catch {
		return [];
	}
}
