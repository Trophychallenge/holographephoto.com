<script lang="ts">
	let { data, form } = $props();
	const formats = [
		['individual-magnet', 'Individual magnet'],
		['single-panel', 'Single-panel magnetic décor'],
		['three-panel', 'Three-panel mural'],
		['four-panel', 'Four-panel mural'],
		['nine-panel', 'Nine-panel mural'],
		['custom', 'Custom configuration'],
		['personalized-mural', 'Personalized magnetic mural']
	];
</script>

<svelte:head
	><title>Seasonal Products | Holographe</title><meta
		name="robots"
		content="noindex,nofollow"
	/></svelte:head
>
<section class="products">
	<p class="eyebrow">Owner tools</p>
	<h1>Seasonal Product Management</h1>
	<p>
		Products remain drafts until you explicitly publish them. Production artwork is stored
		privately; only the selected listing image is public.
	</p>
	{#if form?.error}<p class="error">{form.error}</p>{/if}{#if form?.success}<p class="success">
			{form.success}
		</p>{/if}
	<form method="POST" action="?/create" enctype="multipart/form-data" class="editor">
		<label>Product name<input name="name" required maxlength="140" /></label><label
			>URL slug<input name="slug" required pattern="[a-z0-9-]+" /></label
		><label>Description<textarea name="description" required maxlength="2000"></textarea></label
		><label>Season<input name="season_id" value="christmas" required /></label><label
			>Collection<input name="collection_name" value="Christmas Collection" required /></label
		><label>SKU<input name="sku" required /></label><label
			>Price (USD)<input name="price" inputmode="decimal" required /></label
		><label>Inventory<input name="inventory" type="number" min="0" required /></label><label
			>Format<select name="format_type"
				>{#each formats as item}<option value={item[0]}>{item[1]}</option>{/each}</select
			></label
		><label
			>Format label<input
				name="format_label"
				value="Configure after artwork approval"
				required
			/></label
		><label>Dimensions (optional)<input name="dimensions" /></label><label
			>Panel count (optional)<input name="panel_count" type="number" min="1" /></label
		><label>SEO title<input name="seo_title" maxlength="160" /></label><label
			>SEO description<textarea name="seo_description" maxlength="320"></textarea></label
		><label
			>Public listing image<input
				name="public_image"
				type="file"
				accept="image/png,image/jpeg,image/webp"
				required
			/></label
		><label
			>Private production artwork<input
				name="private_artwork"
				type="file"
				accept="image/png,image/jpeg,image/webp"
				required
			/></label
		><label class="check"
			><input type="checkbox" name="personalization" value="true" /> Personalization available</label
		><label class="check"
			><input type="checkbox" name="featured" value="true" /> Feature after publishing</label
		><button>Create private draft</button>
	</form>
	<h2>Products</h2>
	<div class="list">
		{#each data.products as product}<article>
				{#if product.public_image_url}<img src={product.public_image_url} alt="" />{/if}
				<div>
					<strong>{product.name}</strong>
					<p>
						{product.status} · {product.sku} · {product.price_cents === null
							? 'No price'
							: `$${(product.price_cents / 100).toFixed(2)}`}
					</p>
				</div>
				{#if product.status === 'draft'}<form method="POST" action="?/publish">
						<input type="hidden" name="id" value={product.id} /><button>Publish</button>
					</form>{/if}
			</article>{:else}<p>No seasonal products created yet.</p>{/each}
	</div>
	<p><a href="/admin/seasonal">← Seasonal Storefront Manager</a></p>
</section>

<style>
	.products {
		width: min(1000px, calc(100% - 2rem));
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
		grid-template-columns: repeat(2, 1fr);
		gap: 1rem;
		margin: 2rem 0;
		padding: 1.5rem;
		border: 1px solid #deddd5;
		background: #fffdf8;
		border-radius: 1rem;
	}
	.editor label {
		display: grid;
		gap: 0.4rem;
		font-weight: 700;
	}
	.editor textarea {
		min-height: 6rem;
	}
	.editor input,
	.editor select,
	.editor textarea {
		padding: 0.65rem;
		font: inherit;
	}
	.editor > button {
		grid-column: 1/-1;
	}
	.check {
		display: flex !important;
		align-items: center;
	}
	.products button {
		padding: 0.7rem 1rem;
		border: 0;
		border-radius: 0.5rem;
		background: #124c3b;
		color: #fff;
		font-weight: 700;
	}
	.list {
		display: grid;
		gap: 0.7rem;
	}
	.list article {
		display: flex;
		gap: 1rem;
		align-items: center;
		padding: 1rem;
		border: 1px solid #ddd;
		border-radius: 0.8rem;
	}
	.list img {
		width: 4rem;
		height: 4rem;
		object-fit: cover;
	}
	.list p {
		margin: 0.3rem 0;
	}
	.list form {
		margin-left: auto;
	}
	.error {
		color: #9b2335;
	}
	.success {
		color: #124c3b;
	}
	@media (max-width: 650px) {
		.editor {
			grid-template-columns: 1fr;
		}
	}
</style>
