<script lang="ts">
	import { activeTheme, christmasCollectionDrafts, seasonalThemes } from '$lib/seasonal/storefront';
	const themes = Object.values(seasonalThemes);
</script>

<svelte:head
	><title>Seasonal Storefront Manager | Holographe</title><meta
		name="robots"
		content="noindex,nofollow"
	/></svelte:head
>
<section class="manager">
	<p class="eyebrow">Owner tools</p>
	<h1>Seasonal Storefront Manager</h1>
	<p class="lead">
		Christmas is the active production theme. This protected manager keeps the approved theme
		inventory and publish queue in one place.
	</p>
	<div class="active">
		<span>Active theme</span><strong>{seasonalThemes[activeTheme].name}</strong>
		<p>{seasonalThemes[activeTheme].announcement}</p>
	</div>
	<h2>Available themes</h2>
	<div class="themes">
		{#each themes as theme}<article class:current={theme.id === activeTheme}>
				<strong>{theme.name}</strong><small
					>{theme.id === activeTheme
						? 'Active in this release'
						: 'Available for a future reviewed release'}</small
				>
				<p>{theme.seo.description}</p>
			</article>{/each}
	</div>
	<h2>Christmas publishing queue</h2>
	<p>
		Drafts cannot route to checkout. Add approved artwork, verified format, SKU, price, and
		inventory only after production approval.
	</p>
	<ul>
		{#each christmasCollectionDrafts as item}<li>
				<strong>{item.title}</strong> — Draft; required: {item.requiredAssets.join(', ')}
			</li>{/each}
	</ul>
	<p class="note">
		Theme activation is deliberately source-controlled in <code>activeTheme</code>. This prevents
		unaudited storefront changes; change it in a reviewed deployment after using a private preview.
	</p>
</section>

<style>
	.manager {
		width: min(960px, calc(100% - 2rem));
		margin: 3rem auto 6rem;
		color: #17352c;
	}
	.eyebrow {
		font-size: 0.7rem;
		font-weight: 800;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: #9b2335;
	}
	.lead {
		max-width: 50rem;
		line-height: 1.7;
	}
	.active {
		padding: 1.5rem;
		border-left: 4px solid #d4b483;
		background: #fffdf8;
	}
	.active span,
	.active strong {
		display: block;
	}
	.active strong {
		font:
			500 2rem Georgia,
			serif;
	}
	.themes {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
	}
	.themes article {
		padding: 1rem;
		border: 1px solid #d8d9d0;
		border-radius: 1rem;
		background: #fffdf8;
	}
	.themes article.current {
		border-color: #124c3b;
	}
	.themes small {
		display: block;
		margin-top: 0.4rem;
		color: #9b2335;
	}
	.themes p,
	.manager li {
		line-height: 1.55;
	}
	.note {
		padding: 1rem;
		background: #edf2f3;
	}
	@media (max-width: 700px) {
		.themes {
			grid-template-columns: 1fr;
		}
	}
</style>
