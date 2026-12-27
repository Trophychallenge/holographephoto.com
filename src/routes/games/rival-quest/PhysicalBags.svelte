<script lang="ts">
	let activeTab = $state<'contents' | 'order'>('contents');
	const packages = [
		{ id: 'bags', name: 'Gift Bags Only', price: '$149', details: '10 bags (5 Dragon + 5 Werewolf)' },
		{ id: 'chests', name: 'Gift Bags + Treasure Chests', price: '$199', details: '10 bags + 2 wooden treasure chests (Dragon + Werewolf) with holographic team labels' },
		{ id: 'epic', name: 'Epic Package', price: '$259', details: '10 bags + 2 treasure chests + 1 Dragon Piñata (filled, 2–3 lb candy/toys)' }
	] as const;
	let selectedPackage = $state<'bags' | 'chests' | 'epic'>('bags');
	let selectedExtra = $state<'none' | '5' | '20' | '30'>('none');
	let singleTeam = $state<'Dragon Clan' | 'Werewolf Pack'>('Dragon Clan');
	const extraPrices = { '5': '$74.50', '20': '$259', '30': '$388.50' };
	let selectedMain = $derived(packages.find((item) => item.id === selectedPackage) ?? packages[0]);
	let selectedPrice = $derived(selectedExtra === 'none' ? selectedMain.price : extraPrices[selectedExtra]);
	let selectedPack = $derived(selectedExtra === 'none' ? selectedMain.details : selectedExtra === '5' ? 'Single Team 5 bags (' + singleTeam + ')' : selectedExtra === '20' ? '20 bags (10 Dragon + 10 Werewolf)' : '30 bags (15 Dragon + 15 Werewolf)');

	function switchTab(tab: 'contents' | 'order') {
		activeTab = tab;
	}

	function handleTabKeys(event: KeyboardEvent) {
		if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
		event.preventDefault();
		const next =
			event.key === 'Home'
				? 'contents'
				: event.key === 'End'
					? 'order'
					: activeTab === 'contents'
						? 'order'
						: 'contents';
		switchTab(next);
		document.getElementById(`physical-bags-tab-${next}`)?.focus();
	}
</script>

<section class="physical-bags" id="physical-bags" aria-labelledby="physical-bags-heading">
	<header class="physical-header">
		<div class="physical-copy">
			<p class="physical-kicker">Premium drawstring bags • physical add-on</p>
			<h2 id="physical-bags-heading">Premade Physical Bags — Ready to Order</h2>
			<p>
				Bring Dragon Clan vs. Werewolf Pack to life with premade team goody bags and a
				ready-made treasure hunt set.
			</p>
			<p class="separate-note">
				Physical bags are sold separately from the standalone $9.99 digital kit.
				Every physical bag order includes the $9.99 Rival Quest digital kit FREE — a $9.99 value at no extra charge.
			</p>
		</div>
		<div class="price-card">
			<strong>{selectedPrice} — FREE shipping</strong>
			<small>Party Extras + FREE $9.99 digital kit • Coming soon; ordering is not open yet.</small>
		</div>
	</header>

	<fieldset class="size-picker">
		<legend>Party Extras — choose a package</legend>
		<div class="package-grid">
			{#each packages as option}
				<label class="size-card">
					<input type="radio" name="physical-package" value={option.id} bind:group={selectedPackage} onchange={() => (selectedExtra = 'none')} />
					<span><strong>{option.name} — {option.price}</strong><small>{option.details} • FREE shipping</small></span>
				</label>
			{/each}
		</div>
		<p class="confirm-note">All three packages include the existing per-bag contents and ready-made treasure hunt items. Gift Bags Only does not include wooden chests or a piñata.</p>
		<p class="confirm-note">Treasure chests: DreamsEden wooden chest, 7 × 6 × 5 inches, $19.99 each (supplier reference), with holographic Dragon and Werewolf team labels. Included only in Gift Bags + Treasure Chests and Epic Package.</p>
		<p class="confirm-note">Epic Package piñata: one Blue Panda Dragon Piñata, approximately 16.5 × 11 × 3 inches, easy-fill, filled with 2–3 lb of candy/toys. Piñata type to be confirmed (pull-string vs. hit-with-bat). No werewolf piñata included.</p>
		<fieldset class="secondary-options">
			<legend>Other sizes — secondary options, not additional packages</legend>
			<label class="secondary-option"><input type="radio" name="secondary-size" value="none" bind:group={selectedExtra} /> Main package selected above</label>
			<label class="secondary-option"><input type="radio" name="secondary-size" value="5" bind:group={selectedExtra} /> Single Team 5 bags — $74.50 • FREE shipping</label>
			<label class="secondary-option"><input type="radio" name="secondary-size" value="20" bind:group={selectedExtra} /> 20 bags — $259 • FREE shipping</label>
			<label class="secondary-option"><input type="radio" name="secondary-size" value="30" bind:group={selectedExtra} /> 30 bags — $388.50 • FREE shipping</label>
			{#if selectedExtra === '5'}
				<label class="single-team-choice">Choose your single team:
					<select bind:value={singleTeam} aria-label="Single team">
						<option value="Dragon Clan">Dragon Clan</option>
						<option value="Werewolf Pack">Werewolf Pack</option>
					</select>
				</label>
			{/if}
			<p class="confirm-note">Secondary quantities are bags-only, with existing per-bag contents and treasure hunt items; no wooden chests or piñata. They replace the selected main package, not add to it.</p>
		</fieldset>
		<p class="coupon-note">Bought the $9.99 digital kit? Use RIVAL10 for 10% off the premade bags.</p>
		<p class="confirm-note">The FREE digital kit is included with every physical bag order, even when RIVAL10 is used. This included kit is part of the same order, not a second discount. RIVAL10 cannot be combined with another discount code.</p>
		<p class="confirm-note">Digital delivery plan: after physical checkout is enabled, access your included digital kit through a verified download link on your order confirmation page, using the site's existing Rival Quest download flow. This physical-bundle download integration is not active yet; no link or code is issued while checkout is disabled.</p>
		<p class="confirm-note">RIVAL10 applies to physical bags on holographephoto.com only (not Etsy); it cannot be combined with any other discount. Coupon redemption is not active until checkout launches.</p>
	</fieldset>

	<div class="physical-tabs" role="tablist" aria-label="Physical bags" onkeydown={handleTabKeys}>
		<button
			type="button"
			role="tab"
			id="physical-bags-tab-contents"
			aria-controls="physical-bags-panel-contents"
			aria-selected={activeTab === 'contents'}
			tabindex={activeTab === 'contents' ? 0 : -1}
			onclick={() => switchTab('contents')}
		>What's inside</button>
		<button
			type="button"
			role="tab"
			id="physical-bags-tab-order"
			aria-controls="physical-bags-panel-order"
			aria-selected={activeTab === 'order'}
			tabindex={activeTab === 'order' ? 0 : -1}
			onclick={() => switchTab('order')}
		>Order Now</button>
	</div>

	<div
		id="physical-bags-panel-contents"
		role="tabpanel"
		aria-labelledby="physical-bags-tab-contents"
		tabindex="0"
		hidden={activeTab !== 'contents'}
	>
		<div class="team-grid">
			<article class="team-bag dragon">
				<p class="team-label">DRAGON CLAN</p>
				<h3>Dragon bags</h3>
				<ul>
					<li>Premium drawstring bag</li>
					<li>Red ninja headband</li>
					<li>Dragon temporary tattoo</li>
					<li>Red/gold trinket</li>
					<li>Dragon team welcome card</li>
					<li>Candy + small general goody-bag toys</li>
				</ul>
			</article>
			<article class="team-bag werewolf">
				<p class="team-label">WEREWOLF PACK</p>
				<h3>Werewolf bags</h3>
				<ul>
					<li>Premium drawstring bag</li>
					<li>Blue-grey ninja headband</li>
					<li>Werewolf temporary tattoos</li>
					<li>Blue/silver trinket</li>
					<li>Werewolf team welcome card</li>
					<li>Candy + small general goody-bag toys</li>
				</ul>
			</article>
		</div>

		<article class="treasure-card">
			<div>
				<p class="physical-kicker">Ready-made treasure hunt set</p>
				<h3>Real treasures, ready for the quest.</h3>
				<ul>
					<li>Actual Golden Keys — real keys, not printed</li>
					<li>Real toy gems</li>
					<li>Physical gold coins: +1 Kindness, +5 Golden Key</li>
					<li>Take-home team title cards (5 per team in the base set)</li>
				</ul>
			</div>
			<p class="confirm-note">
				To confirm: key, gem and coin quantities; title-card quantity for 20 bags; exact
				trinkets, candy, toys and quantities.
			</p>
		</article>
	</div>

	<div
		id="physical-bags-panel-order"
		role="tabpanel"
		aria-labelledby="physical-bags-tab-order"
		tabindex="0"
		hidden={activeTab !== 'order'}
	>
		<form class="order-box" method="POST" action="/checkout">
			<input type="hidden" name="product" value="rival-quest-physical-bags" />
			<input type="hidden" name="package" value={selectedExtra === 'none' ? selectedPackage : 'secondary-bags-only'} />
			<input type="hidden" name="party_size" value={selectedExtra === 'none' ? '10' : selectedExtra} />
			<input type="hidden" name="single_team" value={selectedExtra === '5' ? singleTeam : ''} />
			<div>
				<p class="physical-kicker">Party Extras — physical order</p>
				<h3>Order summary</h3>
				<p>
					{selectedPack} + ready-made treasure hunt set.
				</p>
				<p class="confirm-note">FREE shipping. Every physical bag order includes the $9.99 Rival Quest digital kit FREE ($9.99 value, no extra charge). The standalone digital kit is also sold separately.</p>
				<p class="confirm-note">When checkout launches, the included kit is planned for delivery via a verified download link on the order confirmation page (existing download flow; physical-bundle eligibility must be wired first). No download link is issued now.</p>
				<p class="confirm-note">Using RIVAL10 does not remove your free included kit or count as stacking another discount. No additional discount code can be combined with RIVAL10.</p>
				<p class="coupon-note">Bought the $9.99 digital kit? Use RIVAL10 for 10% off the premade bags.</p>
				<p class="confirm-note">For holographephoto.com only, not Etsy. No stacking with other discounts. Coupon not yet redeemable while checkout is disabled.</p>
			</div>
			<div class="order-payment">
				<strong>{selectedPrice} — FREE shipping</strong>
				<button class="checkout-disabled" type="submit" disabled>Coming soon</button>
				<small>Checkout is disabled until Stripe is wired and approved. No payment can be taken yet.</small>
			</div>
		</form>
	</div>
</section>

<style>
	.physical-bags {
		display: grid;
		gap: 1.15rem;
		padding: clamp(1rem, 3vw, 1.6rem);
		border: 1px solid rgba(255, 159, 226, 0.4);
		border-radius: 1.5rem;
		background:
			radial-gradient(ellipse at top left, rgba(241, 100, 202, 0.26), transparent 48%),
			radial-gradient(ellipse at top right, rgba(112, 217, 255, 0.2), transparent 40%),
			linear-gradient(160deg, #3d255e, #201b39 48%, #121b2d);
		color: #fff8ef;
		box-shadow: 0 24px 80px rgba(0, 0, 0, 0.24);
		scroll-margin-top: 1rem;
	}

	h2, h3, p, ul { margin: 0; }
	h2, h3 {
		font-family: 'Cormorant Garamond', 'Georgia', 'Iowan Old Style', serif;
		font-weight: 500;
		color: #fff8ef;
		line-height: 1.06;
		text-wrap: balance;
	}
	h2 { font-size: clamp(2rem, 5vw, 3.5rem); }
	h3 { font-size: clamp(1.55rem, 3vw, 2.2rem); }
	p, li, small { line-height: 1.5; }
	p, li, small { color: rgba(255, 248, 239, 0.88); }
	.physical-header {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(13rem, 0.36fr);
		gap: 1rem;
		align-items: start;
	}
	.physical-copy { display: grid; gap: 0.62rem; }
	.physical-kicker, .team-label {
		color: #ffcf6b;
		font-size: 0.74rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-weight: 800;
	}
	.separate-note {
		color: #fff8ef;
		border-left: 3px solid #ffcf6b;
		padding: 0.55rem 0.85rem;
		font-weight: 700;
		background: rgba(255, 207, 107, 0.11);
		border-radius: 0 0.5rem 0.5rem 0;
	}
	.price-card, .order-payment {
		display: grid;
		gap: 0.45rem;
		padding: 1rem;
		border: 1px solid rgba(255, 207, 107, 0.46);
		border-radius: 1.15rem;
		background: rgba(19, 18, 32, 0.55);
	}
	.price-card strong, .order-payment strong { color: #ffcf6b; font-size: 1.1rem; }
	.size-picker { padding: 0; margin: 0; border: 0; min-width: 0; }
	.size-picker legend { font-weight: 800; margin-bottom: 0.6rem; }
	.size-grid, .team-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
	.package-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; }
	.secondary-options { border: 1px solid rgba(255,255,255,0.22); border-radius: 0.8rem; padding: 0.8rem; margin-top: 0.85rem; display: grid; gap: 0.5rem; }
	.secondary-options legend { font-weight: 700; }
	.secondary-option { display: flex; gap: 0.5rem; align-items: baseline; }
	.size-card {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 1rem;
		padding: 0.9rem;
		background: rgba(255, 255, 255, 0.07);
		cursor: pointer;
	}
	.size-card:has(input:checked) { border-color: #ffcf6b; background: rgba(255, 207, 107, 0.13); }
	.size-card input { accent-color: #ffcf6b; width: 1.1rem; height: 1.1rem; flex: 0 0 auto; }
	.size-card strong, .size-card small { display: block; }
	.size-card strong { font-size: 1.25rem; }
	.team-pair { margin-left: auto; display: flex; gap: 0.27rem; }
	.team-pair i { width: 0.82rem; height: 0.82rem; border-radius: 100%; }
	.dragon-dot { background: #ff835e; }
	.wolf-dot { background: #92cdff; }
	.confirm-note { font-size: 0.86rem; color: #e4dceb; }
	.coupon-note { font-weight: 800; color: #ffcf6b; }
	.single-team-choice { display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; font-weight: 700; }
	.single-team-choice select { font: inherit; padding: 0.5rem; border-radius: 0.5rem; color: #201b39; background: #fff8ef; }
	.size-picker .confirm-note { margin-top: 0.55rem; }
	.physical-tabs { display: flex; gap: 0.5rem; border-bottom: 1px solid rgba(255, 255, 255, 0.18); }
	.physical-tabs button {
		font: inherit;
		font-weight: 800;
		cursor: pointer;
		padding: 0.7rem 1.1rem;
		color: #fff8ef;
		border-radius: 0.85rem 0.85rem 0 0;
		border: 1px solid rgba(255, 255, 255, 0.15);
		border-bottom: 0;
		background: rgba(255, 255, 255, 0.08);
		min-height: 2.75rem;
	}
	.physical-tabs button[aria-selected='true'] { background: #ffcf6b; border-color: #ffcf6b; color: #26182f; }
	.physical-tabs button:focus-visible, .size-card:focus-within { outline: 2px solid #fff8ef; outline-offset: 3px; }
	.team-bag, .treasure-card, .order-box {
		display: grid;
		gap: 0.65rem;
		padding: 1rem;
		border: 1px solid rgba(255, 255, 255, 0.17);
		border-radius: 1.15rem;
		background: rgba(255, 255, 255, 0.07);
	}
	.team-bag.dragon {
		border-color: rgba(255, 131, 94, 0.52);
		background: linear-gradient(135deg, rgba(231, 78, 78, 0.22), rgba(255, 255, 255, 0.04));
	}
	.team-bag.werewolf {
		border-color: rgba(146, 205, 255, 0.52);
		background: linear-gradient(135deg, rgba(79, 147, 232, 0.22), rgba(255, 255, 255, 0.04));
	}
	.werewolf .team-label { color: #b6ddff; }
	ul { padding-left: 1.2rem; display: grid; gap: 0.3rem; }
	.treasure-card { margin-top: 0.75rem; border-color: rgba(255, 207, 107, 0.35); }
	.treasure-card > div, .order-box > div:first-child { display: grid; gap: 0.65rem; }
	.order-box { grid-template-columns: minmax(0, 1fr) minmax(13rem, 0.6fr); align-items: start; }
	.checkout-disabled {
		font: inherit;
		font-weight: 800;
		border: 1px solid rgba(255, 255, 255, 0.22);
		border-radius: 0.75rem;
		padding: 0.7rem;
		color: #e4dceb;
		background: rgba(255, 255, 255, 0.12);
		cursor: not-allowed;
	}
	[hidden] { display: none !important; }
	@media (max-width: 640px) {
		.physical-header, .size-grid, .team-grid, .package-grid, .order-box { grid-template-columns: 1fr; }
		.physical-tabs button { flex: 1; }
	}
</style>
