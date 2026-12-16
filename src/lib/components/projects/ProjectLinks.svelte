<script lang="ts">
	import type { Dict } from '$lib/i18n';
	import type { Project } from '$lib/projects';

	let {
		project,
		t,
		/** Shorter words on phones (small tiles). */
		compact = false
	}: { project: Project; t: Dict['projects']; compact?: boolean } = $props();
</script>

{#snippet label(full: string, short: string)}
	<span class="long">{full}</span><span class="short">{short}</span>
{/snippet}

<div class="links">
	{#if project.links.repo}
		<a
			class="repo"
			href={project.links.repo}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="{t.repo}: {project.title}">{@render label(t.sourceCode, t.code)}</a
		>
	{/if}
	{#if project.links.demo}
		<a
			class="demo"
			href={project.links.demo}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="{t.demo}: {project.title}"
			>{@render label(t.demoLink, compact ? t.demoShort : t.demoLink)}</a
		>
	{/if}
	{#if !project.links.repo && !project.links.demo}
		<span class="private">{@render label(t.privateCode, compact ? t.private : t.privateCode)}</span>
	{/if}
</div>

<style>
	.links {
		display: flex;
		flex: none;
		align-items: center;
		gap: 1.25rem;
	}
	a {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		min-height: 2.75rem;
		color: var(--accent);
		font-weight: 600;
	}
	a:hover {
		text-decoration-thickness: 2px;
	}
	.private {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		color: var(--muted);
	}
	.short {
		display: none;
	}
	/* Phone: code above demo, right-aligned. */
	@media (width < 48rem) {
		.links {
			flex-direction: column;
			align-items: flex-end;
			gap: 0;
			font-size: 0.9375rem;
		}
		.long {
			display: none;
		}
		.short {
			display: inline;
		}
	}
</style>
