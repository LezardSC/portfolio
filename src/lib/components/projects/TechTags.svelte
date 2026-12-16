<script lang="ts">
	let { tech }: { tech: string[] } = $props();
</script>

<ul role="list">
	{#each tech as tag (tag)}
		<li>{tag}</li>
	{/each}
</ul>

<style>
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	li {
		padding: 0.25rem 0.625rem;
		border-radius: var(--radius-sm);
		background: var(--tag);
		color: var(--body);
		font-size: 1rem;
		line-height: 1.2;
	}
	@media (width < 48rem) {
		li {
			padding: 0.3125rem 0.5rem;
			font-size: 0.75rem;
		}
	}
</style>
