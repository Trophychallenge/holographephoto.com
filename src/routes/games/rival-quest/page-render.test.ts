import { render } from 'svelte/server';
import { describe, expect, it, vi } from 'vitest';
import RivalQuestPage from './+page.svelte';

vi.mock('$app/state', () => ({
	page: {
		url: new URL('https://holographephoto.com/games/rival-quest')
	}
}));

vi.mock('@vercel/analytics/sveltekit', () => ({
	track: vi.fn()
}));

describe('/games/rival-quest page', () => {
	it('renders the Party Builder questionnaire with previews and progress', () => {
		const { body } = render(RivalQuestPage);

		expect(body).toContain('Build your Rival Quest party');
		expect(body).toContain('Instant Digital Download');
		expect(body).toContain('Step 1 of 5');
		expect(body).toContain('Where is your quest happening?');
		expect(body).toContain('Indoor Party');
		expect(body).toContain('Outdoor Adventure');
		expect(body).toContain('Pool Party');
		expect(body).toContain('/games/rival-quest/listing-01.jpg');
		expect(body).toContain('Printable kit system');
		expect(body).toContain('Premium holographic card sets');
		expect(body).toContain('No shipping');
		expect(body).toContain('Friendly rivals');
		expect(body).toContain('Premade Physical Bags — Ready to Order');
		expect(body).toContain('Sold separately from the $9.99 digital kit');
		expect(body).toContain('5 Dragon + 5 Werewolf');
		expect(body).toContain('Gift Bags Only');
		expect(body).toContain('Gift Bags + Treasure Chests');
		expect(body).toContain('Epic Package');
		expect(body).toContain('Party Extras');
		expect(body).toContain('$199');
		expect(body).toContain('type to be confirmed');
		expect(body).toContain('10 Dragon + 10 Werewolf');
		expect(body).toContain('$74.50');
		expect(body).toContain('$149');
		expect(body).toContain('$259');
		expect(body).toContain('$388.50');
		expect(body).toContain('FREE shipping');
		expect(body).toContain('secondary options, not additional packages');
		expect(body).toContain('Bought the $9.99 digital kit? Use RIVAL10 for 10% off the premade bags.');
		expect(body).toContain('Every physical bag order includes the $9.99 Rival Quest digital kit FREE');
		expect(body).toContain('verified download link on your order confirmation page');
		expect(body).toContain('not a second discount');
		expect(body).toContain('Order Now');
		expect(body).toMatch(/<button[^>]*disabled[^>]*>Coming soon<\/button>/);
	});
});
