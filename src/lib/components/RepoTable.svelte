<!-- src/lib/components/RepoTable.svelte
     LICENCED DASL-1.0 (c) Clove Twilight
-->

<script lang="ts">
  import IcForkRight from "~icons/ic/outline-fork-right";
  import IcPeople from "~icons/ic/outline-people";
  import { fmtDate } from "#lib";
  import Visibility from "#lib/components/Visibility.svelte";

  type Repo = {
    owner: string;
    name: string;
    description: string;
    isPublic: boolean;
    lastCommit: number | null;
    shared?: boolean;
  };

  let {
    repos,
    showOwner,
    empty,
    searchable = false,
  }: {
    repos: Repo[];
    showOwner: boolean;
    empty: string;
    searchable?: boolean;
  } = $props();

  let query = $state("");

  const visibleRepos = $derived.by(() => {
    const search = query.trim().toLocaleLowerCase();

    if (!search) {
      return repos;
    }

    return repos.filter((repo) =>
      `${repo.name} ${repo.description}`.toLocaleLowerCase().includes(search),
    );
  });
</script>

<div class="table-wrap">
  {#if searchable}
    <label class="search-field">
      <span class="sr-only">Search repositories</span>
      <input
        type="search"
        bind:value={query}
        placeholder="Search repositories…"
        autocomplete="off"
      />
    </label>
  {/if}

  <table>
    <thead>
      <tr>
        <th>repository</th>
        <th>description</th>
        <th>visibility</th>
        <th>updated</th>
      </tr>
    </thead>
    <tbody>
      {#each visibleRepos as repo (`${repo.owner}/${repo.name}`)}
        <tr>
          <td class="repo-name">
            <IcForkRight class="icon" width="16" height="16" />
            {#if showOwner}
              <a class="muted" href="/{repo.owner}">{repo.owner}</a>/{/if}<a href="/{repo.owner}/{repo.name}">{repo.name}</a>
            {#if repo.shared}
              <span class="badge"><IcPeople class="icon" width="12" height="12" /> shared</span>
            {/if}
          </td>
          <td class="muted">{repo.description}</td>
          <td class="mono"><Visibility isPublic={repo.isPublic} /></td>
          <td class="mono">{fmtDate(repo.lastCommit)}</td>
        </tr>
      {:else}
        <tr>
          <td colspan="4" class="empty">
            {query.trim() ? "no repositories match your search" : empty}
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .repo-name {
    font-weight: 600;
    white-space: nowrap;
  }

  .repo-name a {
    text-decoration: none;
  }

  .repo-name a:hover {
    color: var(--accent);
  }

  .search-field {
    display: block;
    max-width: 28rem;
    padding: 1rem 1rem 0;
    margin-bottom: 0.75rem;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
</style>
