<script lang="ts">
	import { seasonalThemes } from '$lib/seasonal/storefront';
	let { data, form } = $props();
	let selected = $state(data.fallback);
	let heroUrl = $state(selected.heroImageUrl ?? '');
	function useRevision(revision: (typeof data.revisions)[number]) {
		selected = revision.config;
		heroUrl = revision.config.heroImageUrl ?? '';
	}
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
	<p>
		Save a private draft, preview it in this editor, then publish approved changes. Every publish
		retains a restore point.
	</p>
	{#if form?.error}<p class="error">{form.error}</p>{/if}{#if form?.success}<p class="success">
			{form.success}
		</p>{/if}
	<form method="POST" action="?/uploadHero" enctype="multipart/form-data">
		<label
			>Replace public hero artwork <input
				name="hero"
				type="file"
				accept="image/png,image/jpeg,image/webp"
				required
			/></label
		><button>Upload hero</button>
	</form>
	{#if form?.heroUrl}{@const _ = heroUrl = form.heroUrl}{/if}
	<form method="POST" class="editor">
		<label
			>Theme<select name="theme_id" bind:value={selected.themeId}
				>{#each Object.values(seasonalThemes) as theme}<option value={theme.id}>{theme.name}</option
					>{/each}</select
			></label
		><label
			>Announcement<input
				name="announcement"
				bind:value={selected.announcement}
				maxlength="220"
			/></label
		><label>Headline<input name="headline" bind:value={selected.headline} maxlength="120" /></label
		><label
			>Supporting copy<textarea
				name="supporting_copy"
				bind:value={selected.supportingCopy}
				maxlength="600"
			></textarea></label
		><label
			>Featured collection<input
				name="featured_collection"
				bind:value={selected.featuredCollection}
				maxlength="80"
			/></label
		><label>Public hero URL<input name="hero_image_url" bind:value={heroUrl} /></label><label
			class="check"
			><input
				type="checkbox"
				name="effects_enabled"
				value="true"
				bind:checked={selected.effectsEnabled}
			/> Enable decorative effects</label
		>
		<div>
			<button formaction="?/save">Save private draft</button><button
				class="publish"
				formaction="?/publish">Publish approved changes</button
			>
		</div>
	</form>
	<h2>Saved revisions</h2>
	<div class="revisions">
		{#each data.revisions as revision}<article>
				<strong>{revision.theme_id} · {revision.status}</strong><small
					>{new Date(revision.created_at).toLocaleString()}</small
				><button type="button" onclick={() => useRevision(revision)}>Load draft</button>
				<form method="POST" action="?/restore">
					<input type="hidden" name="revision_id" value={revision.id} /><input
						type="hidden"
						name="config"
						value={JSON.stringify(revision.config)}
					/><button>Restore & publish</button>
				</form>
			</article>{:else}<p>
				No database revisions yet; source-controlled Christmas fallback is active.
			</p>{/each}
	</div>
	<p><a href="/admin/products">Manage seasonal products →</a></p>
</section>

<style>
	.manager {
		width: min(900px, calc(100% - 2rem));
		margin: 3rem auto 6rem;
	}
	.eyebrow {
		color: #9b2335;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.14em;
		font-size: 0.7rem;
	}
	.editor {
		display: grid;
		gap: 1rem;
		margin: 2rem 0;
		padding: 1.5rem;
		background: #fffdf8;
		border: 1px solid #deddd5;
		border-radius: 1rem;
	}
	.editor label {
		display: grid;
		gap: 0.4rem;
		font-weight: 700;
	}
	.editor input,
	.editor select,
	.editor textarea {
		padding: 0.7rem;
		font: inherit;
	}
	.editor textarea {
		min-height: 7rem;
	}
	.check {
		display: flex !important;
		align-items: center;
	}
	.editor button,
	form button {
		padding: 0.7rem 1rem;
		border: 0;
		border-radius: 0.5rem;
		background: #124c3b;
		color: #fff;
		font-weight: 700;
	}
	.publish {
		background: #9b2335;
		margin-left: 0.6rem;
	}
	.revisions {
		display: grid;
		gap: 0.7rem;
	}
	.revisions article {
		display: flex;
		align-items: center;
		gap: 0.8rem;
		flex-wrap: wrap;
		padding: 1rem;
		border: 1px solid #ddd;
		border-radius: 0.7rem;
	}
	.revisions small {
		color: #667;
	}
	.error {
		color: #9b2335;
	}
	.success {
		color: #124c3b;
	}
</style>
