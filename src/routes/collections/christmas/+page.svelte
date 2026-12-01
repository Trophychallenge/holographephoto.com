<script lang="ts">
	import { resolve } from '$app/paths';
	import { christmasCollectionDrafts } from '$lib/seasonal/storefront';
</script>

<svelte:head>
	<title>Christmas Collection | Holographe</title>
	<meta
		name="description"
		content="A forthcoming collection of holographic Christmas magnetic decor and personalized holiday keepsakes."
	/>
	<link rel="canonical" href="https://holographephoto.com/collections/christmas" />
</svelte:head>

<div class="christmas-collection">
	<section class="hero">
		<p class="eyebrow">Holiday 2026</p>
		<h1>A Christmas collection made to catch the light.</h1>
		<p>
			Our artist-created Christmas magnetic murals and personalized holiday pieces are being
			prepared with the care a gift-worthy collection deserves.
		</p>
		<a class="button" href={resolve('/customize')}>Create Your Own Keepsake</a>
	</section>
	<section aria-labelledby="collection-heading">
		<div class="intro">
			<p class="eyebrow">In the studio</p>
			<h2 id="collection-heading">The holiday collection</h2>
			<p>
				These editions are intentionally unpublished until finished artwork, product photography,
				pricing, and production details are approved. Nothing below is available for checkout yet.
			</p>
		</div>
		<div class="grid">
			{#each christmasCollectionDrafts as item (item.id)}
				<article class="draft-card">
					<span>Artwork in preparation</span>
					<h3>{item.title}</h3>
					<p>{item.description}</p>
					<small>Required: {item.requiredAssets.join(' · ')}</small>
				</article>
			{/each}
		</div>
	</section>
	<section class="compatibility">
		<p class="eyebrow">Made thoughtfully</p>
		<h2>For the surfaces that welcome magnets.</h2>
		<p>
			Magnetic appliance decor requires a compatible magnetic surface. We’ll publish exact format,
			fit, care, and fulfillment details only after each finished design is approved.
		</p>
		<a href={resolve('/contact')}>Ask about a custom Christmas piece →</a>
	</section>
</div>

<style>
	:global(body) {
		background: #f8f5ef;
		color: #17352c;
	}
	.christmas-collection {
		width: min(1160px, calc(100% - 2rem));
		margin: auto;
		padding: clamp(2rem, 6vw, 5rem) 0 6rem;
	}
	.hero {
		min-height: 28rem;
		display: grid;
		align-content: center;
		gap: 1.35rem;
		padding: clamp(2rem, 7vw, 6rem);
		border-radius: 2rem;
		background:
			radial-gradient(circle at 82% 20%, rgba(212, 180, 131, 0.55), transparent 25%),
			radial-gradient(circle at 15% 80%, rgba(221, 228, 236, 0.9), transparent 27%),
			linear-gradient(135deg, #174837, #f8f5ef 62%);
		box-shadow: 0 24px 65px rgba(20, 57, 44, 0.14);
	}
	.eyebrow {
		text-transform: uppercase;
		letter-spacing: 0.16em;
		font-weight: 700;
		font-size: 0.7rem;
		color: #9b2335;
	}
	.hero h1,
	.intro h2,
	.compatibility h2 {
		font:
			500 clamp(2.7rem, 6vw, 5.8rem)/0.95 Georgia,
			serif;
		letter-spacing: -0.06em;
		margin: 0;
		max-width: 11ch;
	}
	.hero > p:not(.eyebrow) {
		max-width: 38rem;
		font-size: 1.1rem;
		line-height: 1.65;
	}
	.button {
		width: max-content;
		background: #124c3b;
		color: #fff;
		padding: 0.9rem 1.2rem;
		border-radius: 999px;
		font-weight: 700;
	}
	.intro {
		max-width: 45rem;
		margin: 5rem 0 2rem;
	}
	.intro h2,
	.compatibility h2 {
		font-size: clamp(2.25rem, 4vw, 3.8rem);
		margin: 0.7rem 0;
	}
	.intro p:not(.eyebrow),
	.compatibility p {
		line-height: 1.7;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}
	.draft-card {
		min-height: 16rem;
		display: grid;
		align-content: end;
		gap: 0.75rem;
		padding: 1.4rem;
		border: 1px solid #d8d7ce;
		border-radius: 1.25rem;
		background: linear-gradient(145deg, #fffdf9, #edf2f3);
	}
	.draft-card span {
		color: #9b2335;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		font-size: 0.62rem;
		font-weight: 700;
	}
	.draft-card h3 {
		margin: 0;
		font:
			500 1.7rem/1 Georgia,
			serif;
	}
	.draft-card p,
	.draft-card small {
		margin: 0;
		line-height: 1.55;
	}
	.draft-card small {
		color: #5a665f;
	}
	.compatibility {
		margin-top: 4rem;
		padding: 2rem;
		border-left: 4px solid #d4b483;
		background: #fffdf9;
	}
	.compatibility a {
		color: #124c3b;
		font-weight: 700;
	}
	@media (max-width: 720px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.hero {
			min-height: 0;
		}
	}
</style>
