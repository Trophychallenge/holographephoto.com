import type { LayoutServerLoad } from './$types';
import { publishedStorefront } from '$lib/server/seasonal-management';

export const load: LayoutServerLoad = async () => ({ storefront: await publishedStorefront() });
