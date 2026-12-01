<script lang="ts">
	import { resolve } from '$app/paths';
	import { activeTheme, seasonalThemes } from '$lib/seasonal/storefront';
	const theme = seasonalThemes[activeTheme];
	const gifts = [
		['Gifts for Mom', 'Turn the photo she loves into a light-catching keepsake.'],
		['Gifts for Grandma', 'A favorite family memory, made to live close by.'],
		['Gifts for Families', 'Make one meaningful image part of the season’s traditions.'],
		[
			'Pet Lovers & Memorials',
			'Honor a beloved companion with a personal image and a thoughtful note.'
		],
		['For Couples', 'A shared memory with a little more movement and light.'],
		['Someone Who Has Everything', 'Give a keepsake that begins with a memory, not a catalog.']
	];
</script>

<svelte:head>
	<title>{theme.seo.title}</title><meta name="description" content={theme.seo.description} />
	<meta property="og:title" content="Make the Season Shine. | Holographe" /><meta
		property="og:description"
		content="Personalized holographic Christmas gifts and light-catching keepsakes."
	/>
	<link rel="canonical" href="https://holographephoto.com/" />
</svelte:head>

<div class="holiday-home">
	<section class="hero" aria-labelledby="hero-title">
		<div class="snow" aria-hidden="true"></div>
		<div class="hero-copy">
			<p class="eyebrow">Holographe Holiday Atelier</p>
			<h1 id="hero-title">Make the<br /><em>Season Shine.</em></h1>
			<p>
				Transform your favorite memories into extraordinary holographic keepsakes, personalized
				Christmas gifts, and holiday décor that shines in a whole new light.
			</p>
			<div class="actions">
				<a class="primary" href={resolve('/collections/christmas')}>Shop Christmas</a><a
					class="secondary"
					href={resolve('/customize')}>Create Your Own</a
				>
			</div>
		</div>
		<div class="hero-object">
			<img
				src="/holographe/jess-holo-hero.webp"
				alt="Personalized Holographe keepsake catching the light"
			/>
		</div>
	</section>
	<section class="editorial">
		<div>
			<p class="eyebrow">Holiday decor</p>
			<h2>Christmas, composed in light.</h2>
			<p>
				Our forthcoming magnetic mural collection is being prepared with finished, owner-approved
				artwork—not generated stand-ins. Discover the collection preview or make a personal piece
				today.
			</p>
			<a href={resolve('/collections/christmas')}>Explore the Christmas collection →</a>
		</div>
		<img src="/holographe/packaging-front.png" alt="Holographe gift-ready packaging" />
	</section>
	<section class="statement">
		<p class="eyebrow">A gift with a point of view</p>
		<h2>Some gifts are opened. Others are remembered.</h2>
		<p>Give something personal, meaningful, and made to shine.</p>
	</section>
	<section class="feature-grid" aria-label="Gift ideas">
		<article>
			<p class="eyebrow">Personalized photo magnets</p>
			<h3>Favorite memories, in a new light.</h3>
			<p>Upload a photo, add an optional overlay or message, and make a custom keepsake.</p>
			<a href={resolve('/customize')}>Start with your photo →</a>
		</article>
		<article>
			<p class="eyebrow">Family gifting</p>
			<h3>Made to feel like it was chosen.</h3>
			<p>For the people who make the season matter most.</p>
			<a href={resolve('/prices')}>View keepsake sets →</a>
		</article>
		<article>
			<p class="eyebrow">Pet lovers</p>
			<h3>Hold their memory close.</h3>
			<p>
				A gentle, personal place for the pet portraits and memorial keepsakes that deserve care.
			</p>
			<a href={resolve('/customize')}>Create a pet keepsake →</a>
		</article>
	</section>
	<section class="how">
		<p class="eyebrow">The Holographe difference</p>
		<h2>Personal, magnetic, light-reactive.</h2>
		<div>
			<p><strong>1. Start with a memory.</strong> Choose a photograph that means something.</p>
			<p><strong>2. Make it yours.</strong> Add an optional overlay, text, or personal request.</p>
			<p>
				<strong>3. Watch it shift.</strong> Our holographic finish is designed to catch changing light
				and create dimensional visual movement.
			</p>
		</div>
		<small
			>Magnetic appliance décor requires a compatible magnetic surface. Specific care and fit
			guidance is provided with approved products.</small
		>
	</section>
	<section class="gift-section">
		<p class="eyebrow">Gift discovery</p>
		<h2>Find the feeling you’re giving.</h2>
		<div class="gift-grid">
			{#each gifts as gift}<a href={resolve('/customize')}
					><strong>{gift[0]}</strong><span>{gift[1]}</span></a
				>{/each}
		</div>
	</section>
	<section class="faq">
		<p class="eyebrow">Questions, answered</p>
		<h2>Holiday gifting, without the guesswork.</h2>
		<details>
			<summary>What makes a Holographe piece different?</summary>
			<p>
				It begins with a personal image and is designed with a holographic finish that responds to
				changing light.
			</p>
		</details>
		<details>
			<summary>Can I create a custom Christmas gift?</summary>
			<p>
				Yes. Start in the customizer to upload a photo, add an overlay or note, and prepare your
				order for secure checkout.
			</p>
		</details>
		<details>
			<summary>Will magnetic décor work on every appliance?</summary>
			<p>
				No. Magnetic products require a compatible magnetic surface. We avoid universal
				compatibility claims because appliance materials vary.
			</p>
		</details>
		<details>
			<summary>Are Christmas murals available now?</summary>
			<p>
				The Christmas collection interface is ready, but individual designs remain unpublished until
				their artwork, format, price, and production details are owner-approved.
			</p>
		</details>
	</section>
	<section class="support">
		<div>
			<p class="eyebrow">Need a hand?</p>
			<h2>We’re here for the meaningful details.</h2>
			<p>
				Questions about a custom order, a special request, or a compatible surface? Contact the
				Holographe studio.
			</p>
		</div>
		<a class="primary" href={resolve('/contact')}>Contact Holographe</a>
	</section>
</div>

<style>
	:global(body) {
		background: #f8f5ef;
		color: #17352c;
	}
	.holiday-home {
		overflow: hidden;
	}
	.hero,
	.editorial,
	.feature-grid,
	.how,
	.gift-section,
	.faq,
	.support {
		width: min(1160px, calc(100% - 2rem));
		margin-inline: auto;
	}
	.hero {
		position: relative;
		display: grid;
		grid-template-columns: 1.05fr 0.95fr;
		align-items: center;
		min-height: clamp(35rem, 70vh, 48rem);
		padding: clamp(2rem, 7vw, 6rem);
		margin-top: 1rem;
		border-radius: 2rem;
		background:
			radial-gradient(circle at 74% 14%, rgba(212, 180, 131, 0.58), transparent 19%),
			radial-gradient(circle at 25% 90%, rgba(221, 228, 236, 0.95), transparent 29%),
			linear-gradient(130deg, #164535, #f8f5ef 64%);
		box-shadow: 0 25px 75px rgba(18, 76, 59, 0.16);
	}
	.hero-copy {
		position: relative;
		z-index: 2;
	}
	.eyebrow {
		margin: 0;
		color: #9b2335;
		font-size: 0.68rem;
		font-weight: 800;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}
	.hero h1,
	.editorial h2,
	.statement h2,
	.how h2,
	.gift-section h2,
	.faq h2,
	.support h2 {
		margin: 0.8rem 0 1.25rem;
		font:
			500 clamp(3.1rem, 7vw, 6.5rem)/0.86 Georgia,
			serif;
		letter-spacing: -0.07em;
	}
	.hero h1 em {
		color: #9b2335;
		font-weight: 400;
	}
	.hero-copy > p:not(.eyebrow) {
		max-width: 34rem;
		font-size: 1.08rem;
		line-height: 1.7;
	}
	.actions {
		display: flex;
		gap: 0.8rem;
		flex-wrap: wrap;
		margin-top: 2rem;
	}
	.primary,
	.secondary {
		display: inline-block;
		border-radius: 999px;
		padding: 0.9rem 1.25rem;
		font-weight: 750;
	}
	.primary {
		background: #124c3b;
		color: #fff;
	}
	.secondary {
		border: 1px solid #124c3b;
		color: #124c3b;
		background: rgba(255, 255, 255, 0.65);
	}
	.hero-object {
		position: relative;
		z-index: 1;
		justify-self: center;
		width: min(100%, 27rem);
		transform: rotate(3deg);
	}
	.hero-object img {
		display: block;
		width: 100%;
		border: 10px solid rgba(255, 255, 255, 0.75);
		box-shadow: 0 30px 55px rgba(11, 53, 40, 0.25);
	}
	.snow {
		position: absolute;
		inset: 0;
		opacity: 0.45;
		background-image:
			radial-gradient(#fff 1px, transparent 1.8px), radial-gradient(#fff 1px, transparent 1.6px);
		background-position:
			0 0,
			43px 57px;
		background-size:
			70px 70px,
			100px 100px;
		pointer-events: none;
	}
	.editorial {
		display: grid;
		grid-template-columns: 1fr 0.8fr;
		gap: clamp(2rem, 8vw, 8rem);
		align-items: center;
		padding: clamp(4rem, 10vw, 8rem) 0;
	}
	.editorial h2,
	.how h2,
	.gift-section h2,
	.faq h2,
	.support h2 {
		font-size: clamp(2.5rem, 5vw, 4.5rem);
		line-height: 0.94;
	}
	.editorial p:not(.eyebrow),
	.how p,
	.support p {
		line-height: 1.75;
	}
	.editorial a,
	.feature-grid a {
		color: #124c3b;
		font-weight: 750;
	}
	.editorial img {
		width: 100%;
		border-radius: 1.25rem;
		background: #dde4ec;
	}
	.statement {
		padding: clamp(4rem, 10vw, 8rem) max(1rem, calc((100vw - 1060px) / 2));
		text-align: center;
		color: #fff;
		background: #124c3b;
	}
	.statement h2 {
		max-width: 12ch;
		margin-inline: auto;
		font-size: clamp(2.6rem, 5vw, 5rem);
	}
	.statement p:last-child {
		font-size: 1.1rem;
	}
	.feature-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
		padding: 5rem 0;
	}
	.feature-grid article {
		min-height: 18rem;
		padding: 1.5rem;
		border: 1px solid #d7d8d0;
		border-radius: 1.25rem;
		background: #fffdf9;
		display: grid;
		align-content: start;
		gap: 1rem;
	}
	.feature-grid h3 {
		margin: 0;
		font:
			500 2rem/1 Georgia,
			serif;
	}
	.feature-grid p:not(.eyebrow) {
		margin: 0;
		line-height: 1.65;
	}
	.feature-grid a {
		align-self: end;
	}
	.how {
		padding: 4rem;
		border-radius: 1.5rem;
		background: linear-gradient(135deg, #e4eceb, #fffaf4);
	}
	.how > div {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}
	.how strong {
		display: block;
		color: #9b2335;
	}
	.how small {
		display: block;
		margin-top: 1rem;
		line-height: 1.5;
	}
	.gift-section,
	.faq {
		padding: 6rem 0;
	}
	.gift-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1px;
		background: #d6d7d0;
		border: 1px solid #d6d7d0;
	}
	.gift-grid a {
		display: grid;
		gap: 0.7rem;
		min-height: 9rem;
		padding: 1.2rem;
		background: #f8f5ef;
		color: #17352c;
	}
	.gift-grid strong {
		font:
			500 1.45rem Georgia,
			serif;
	}
	.gift-grid span {
		line-height: 1.5;
	}
	.faq {
		max-width: 760px;
	}
	.faq details {
		padding: 1.15rem 0;
		border-top: 1px solid #cbd1ca;
	}
	.faq summary {
		cursor: pointer;
		font:
			500 1.25rem Georgia,
			serif;
	}
	.faq p {
		max-width: 44rem;
		line-height: 1.65;
	}
	.support {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 2rem;
		padding: 3rem;
		margin-bottom: 5rem;
		border-radius: 1.5rem;
		background: #d4b483;
	}
	.support h2 {
		font-size: clamp(2.2rem, 4vw, 3.5rem);
		margin-bottom: 0.6rem;
	}
	.support p {
		max-width: 40rem;
	}
	@media (prefers-reduced-motion: no-preference) {
		.snow {
			animation: drift 18s linear infinite;
		}
		@keyframes drift {
			to {
				background-position:
					70px 120px,
					0 180px;
			}
		}
	}
	@media (max-width: 760px) {
		.hero,
		.editorial {
			grid-template-columns: 1fr;
		}
		.hero {
			padding: 2rem;
			min-height: 0;
		}
		.hero-object {
			width: min(76%, 20rem);
			margin-top: 1rem;
		}
		.feature-grid,
		.how > div,
		.gift-grid {
			grid-template-columns: 1fr;
		}
		.how {
			padding: 2rem;
		}
		.support {
			display: grid;
		}
		.support .primary {
			width: max-content;
		}
	}
</style>
