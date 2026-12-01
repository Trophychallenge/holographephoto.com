import type { RequestHandler } from './$types';

const publicPaths = [
	'/',
	'/collections/christmas',
	'/customize',
	'/prices',
	'/formats',
	'/gallery',
	'/technology',
	'/contact',
	'/business-cards',
	'/games/rival-quest',
	'/collections/halloween'
];

export const GET: RequestHandler = ({ url }) =>
	new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${publicPaths.map((path) => `<url><loc>${url.origin}${path}</loc></url>`).join('')}</urlset>`,
		{ headers: { 'content-type': 'application/xml', 'cache-control': 'public, max-age=3600' } }
	);
