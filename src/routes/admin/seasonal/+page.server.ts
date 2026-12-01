import { fail, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { put } from '@vercel/blob';
import {
	fallbackConfig,
	saveStorefront,
	storefrontRevisions,
	validateStorefront
} from '$lib/server/seasonal-management';

export const load: PageServerLoad = async () => ({
	revisions: await storefrontRevisions(),
	fallback: fallbackConfig
});
const string = (form: FormData, key: string) => String(form.get(key) ?? '');
function configFrom(form: FormData) {
	return validateStorefront({
		themeId: string(form, 'theme_id'),
		headline: string(form, 'headline'),
		supportingCopy: string(form, 'supporting_copy'),
		announcement: string(form, 'announcement'),
		featuredCollection: string(form, 'featured_collection'),
		heroImageUrl: string(form, 'hero_image_url'),
		effectsEnabled: form.get('effects_enabled') === 'true'
	});
}
export const actions: Actions = {
	save: async ({ request }) => {
		try {
			const id = await saveStorefront(configFrom(await request.formData()), 'admin-basic-auth');
			return { success: 'Draft saved privately.', revisionId: id };
		} catch (error) {
			return fail(400, { error: error instanceof Error ? error.message : 'Unable to save draft.' });
		}
	},
	publish: async ({ request }) => {
		try {
			const id = await saveStorefront(
				configFrom(await request.formData()),
				'admin-basic-auth',
				true
			);
			return { success: 'Seasonal storefront published.', revisionId: id };
		} catch (error) {
			return fail(400, { error: error instanceof Error ? error.message : 'Unable to publish.' });
		}
	},
	restore: async ({ request }) => {
		try {
			const form = await request.formData();
			const id = await saveStorefront(
				validateStorefront(JSON.parse(string(form, 'config'))),
				'admin-basic-auth',
				true,
				string(form, 'revision_id')
			);
			return { success: 'Published configuration restored.', revisionId: id };
		} catch {
			return fail(400, { error: 'That saved revision is invalid.' });
		}
	},
	uploadHero: async ({ request }) => {
		const form = await request.formData();
		const file = form.get('hero');
		if (!(file instanceof File) || !file.type.startsWith('image/') || file.size > 8_000_000)
			return fail(400, { error: 'Upload an image smaller than 8MB.' });
		try {
			const blob = await put(
				`seasonal/public-hero/${Date.now()}-${file.name.replace(/[^a-z0-9._-]/gi, '-')}`,
				file,
				{ access: 'public', addRandomSuffix: true, contentType: file.type }
			);
			return {
				heroUrl: blob.url,
				success: 'Hero image uploaded. Save or publish the configuration to use it.'
			};
		} catch {
			return fail(503, { error: 'Hero upload is unavailable.' });
		}
	}
};
