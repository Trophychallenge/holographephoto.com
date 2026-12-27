import { afterEach, describe, expect, it, vi } from 'vitest';
import { POST } from './+server';

vi.mock('$env/dynamic/private', () => ({ env: process.env }));

describe('Rival Quest physical bags draft', () => {
	afterEach(() => vi.unstubAllEnvs());

	it.each(['5', '10', '20', '30', 'invalid'])('blocks physical orders for %s bags even with a supplied price', async (partySize) => {
		vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_unit');
		const fetch = vi.fn();
		const form = new FormData();
		form.set('product', 'rival-quest-physical-bags');
		form.set('party_size', partySize);
		form.set('price', '1');
		form.set('quantity', '1');
		const response = await POST({
			request: new Request('https://holographephoto.com/checkout', {
				method: 'POST',
				headers: { 'x-holograph-ajax': '1' },
				body: form
			}),
			url: new URL('https://holographephoto.com/checkout'),
			fetch
		} as unknown as Parameters<typeof POST>[0]);
		expect(response.status).toBe(503);
		expect(await response.json()).toEqual({ error: expect.stringContaining('checkout is coming soon') });
		expect(fetch).not.toHaveBeenCalled();
	});
});
