export async function fetchGitHubProfile(username, signal) {
  const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  })

  if (!response.ok) throw new Error(`GitHub respondió con el estado ${response.status}`)

  const { public_repos, followers } = await response.json()
  return { publicRepos: public_repos, followers }
}
