export type SeasonId =
	| 'evergreen'
	| 'christmas'
	| 'winter'
	| 'valentines'
	| 'spring'
	| 'summer'
	| 'halloween'
	| 'thanksgiving';

export type SeasonalTheme = {
	id: SeasonId;
	name: string;
	announcement: string;
	collectionHref: string;
	collectionLabel: string;
	palette: { ink: string; paper: string; pine: string; berry: string; gold: string; frost: string };
	seo: { title: string; description: string };
};

// This file is the single publish-safe seasonal control plane. Themes can be previewed with
// ?theme=<id>; production stays on the activeTheme unless the owner changes this value in a reviewed deploy.
export const activeTheme: SeasonId = 'christmas';

export const seasonalThemes: Record<SeasonId, SeasonalTheme> = {
	evergreen: {
		id: 'evergreen',
		name: 'Evergreen',
		announcement: 'Personalized holographic keepsakes, made to shine.',
		collectionHref: '/customize',
		collectionLabel: 'Create your own',
		palette: {
			ink: '#17322b',
			paper: '#f8f5ef',
			pine: '#124c3b',
			berry: '#9b2335',
			gold: '#d4b483',
			frost: '#dde4ec'
		},
		seo: {
			title: 'Holographe | Personalized Holographic Keepsakes',
			description: 'Personalized holographic photo keepsakes and magnetic decor.'
		}
	},
	christmas: {
		id: 'christmas',
		name: 'Christmas',
		announcement: 'Christmas Looks Better in Holographic ✦ Discover Our Holiday Collection',
		collectionHref: '/collections/christmas',
		collectionLabel: 'Shop Christmas',
		palette: {
			ink: '#16352c',
			paper: '#f8f5ef',
			pine: '#124c3b',
			berry: '#9b2335',
			gold: '#d4b483',
			frost: '#dde4ec'
		},
		seo: {
			title: 'Personalized Christmas Photo Magnets & Holographic Gifts | Holographe',
			description:
				'Create personalized Christmas photo magnets, meaningful holographic gifts, and magnetic holiday decor made to catch the light.'
		}
	},
	winter: {
		id: 'winter',
		name: 'Winter',
		announcement: 'A little winter light changes everything.',
		collectionHref: '/customize',
		collectionLabel: 'Create a keepsake',
		palette: {
			ink: '#17324c',
			paper: '#f8f5ef',
			pine: '#315b67',
			berry: '#9b2335',
			gold: '#d4b483',
			frost: '#dde4ec'
		},
		seo: {
			title: 'Winter Keepsakes | Holographe',
			description: 'Light-catching personalized keepsakes for winter.'
		}
	},
	valentines: {
		id: 'valentines',
		name: "Valentine's Day",
		announcement: 'Made for the ones you love.',
		collectionHref: '/customize',
		collectionLabel: 'Create a gift',
		palette: {
			ink: '#5b2633',
			paper: '#fff9f7',
			pine: '#456456',
			berry: '#9b2335',
			gold: '#d6a79a',
			frost: '#f2e7e5'
		},
		seo: {
			title: 'Personalized Valentine Gifts | Holographe',
			description: 'Personalized holographic keepsakes for the people you love.'
		}
	},
	spring: {
		id: 'spring',
		name: 'Spring / Easter',
		announcement: 'A fresh season for favorite memories.',
		collectionHref: '/customize',
		collectionLabel: 'Create a keepsake',
		palette: {
			ink: '#294239',
			paper: '#fffdf7',
			pine: '#52715c',
			berry: '#a55a6a',
			gold: '#d4b483',
			frost: '#e6efe9'
		},
		seo: {
			title: 'Spring Keepsakes | Holographe',
			description: 'Personalized holographic keepsakes for spring.'
		}
	},
	summer: {
		id: 'summer',
		name: 'Summer',
		announcement: 'Keep the brightest memories close.',
		collectionHref: '/customize',
		collectionLabel: 'Create a keepsake',
		palette: {
			ink: '#18374b',
			paper: '#fffdf7',
			pine: '#28665c',
			berry: '#b65343',
			gold: '#d4b483',
			frost: '#dcecf0'
		},
		seo: {
			title: 'Summer Keepsakes | Holographe',
			description: 'Personalized holographic keepsakes for summer.'
		}
	},
	halloween: {
		id: 'halloween',
		name: 'Halloween',
		announcement: 'The Holographe Halloween collection is waiting in the wings.',
		collectionHref: '/collections/halloween',
		collectionLabel: 'Explore Halloween',
		palette: {
			ink: '#25162e',
			paper: '#fbf5ef',
			pine: '#274536',
			berry: '#8f3326',
			gold: '#c89558',
			frost: '#e7d8d1'
		},
		seo: {
			title: 'Halloween Magnetic Decor | Holographe',
			description: 'Holographic Halloween magnetic murals and decor.'
		}
	},
	thanksgiving: {
		id: 'thanksgiving',
		name: 'Thanksgiving',
		announcement: 'Gather the memories that matter.',
		collectionHref: '/customize',
		collectionLabel: 'Create a keepsake',
		palette: {
			ink: '#513628',
			paper: '#fffaf2',
			pine: '#4b5940',
			berry: '#8f3d2e',
			gold: '#c89655',
			frost: '#f0e7d7'
		},
		seo: {
			title: 'Thanksgiving Keepsakes | Holographe',
			description: 'Personalized holographic keepsakes for gathering season.'
		}
	}
};

export type SeasonalCollectionDraft = {
	id: string;
	title: string;
	description: string;
	status: 'draft';
	requiredAssets: string[];
};

export const christmasCollectionDrafts: SeasonalCollectionDraft[] = [
	{
		id: 'christmas-in-manhattan',
		title: 'Christmas in Manhattan',
		description: 'A polished city holiday story in light and reflection.',
		status: 'draft',
		requiredAssets: ['Primary 4:5 product image', 'Detail / installed image', 'Square social crop']
	},
	{
		id: 'enchanted-christmas',
		title: 'Enchanted Christmas',
		description: 'An elegant winter fantasy designed for a magnetic surface.',
		status: 'draft',
		requiredAssets: ['Primary 4:5 product image', 'Detail / installed image', 'Square social crop']
	},
	{
		id: 'cardinal-christmas',
		title: 'Cardinal Christmas',
		description: 'A warm seasonal composition for meaningful home decor.',
		status: 'draft',
		requiredAssets: ['Primary 4:5 product image', 'Detail / installed image', 'Square social crop']
	},
	{
		id: 'champagne-christmas',
		title: 'Champagne Christmas',
		description: 'Champagne gold, crystal, and restrained holiday glamour.',
		status: 'draft',
		requiredAssets: ['Primary 4:5 product image', 'Detail / installed image', 'Square social crop']
	},
	{
		id: 'winter-wonderland',
		title: 'Winter Wonderland',
		description: 'A calm, bright winter scene with holographic movement.',
		status: 'draft',
		requiredAssets: ['Primary 4:5 product image', 'Detail / installed image', 'Square social crop']
	},
	{
		id: 'family-christmas',
		title: 'Personalized Family Christmas',
		description: 'A made-to-order family memory piece.',
		status: 'draft',
		requiredAssets: ['Customer-approved source photo workflow', 'Proof image', 'Product photograph']
	},
	{
		id: 'pet-portraits',
		title: 'Christmas Pet Portraits',
		description: 'A thoughtful holiday keepsake for pet lovers.',
		status: 'draft',
		requiredAssets: ['Customer-approved source photo workflow', 'Proof image', 'Product photograph']
	}
];

export function themeForPreview(value: string | null | undefined) {
	return value && value in seasonalThemes
		? seasonalThemes[value as SeasonId]
		: seasonalThemes[activeTheme];
}
