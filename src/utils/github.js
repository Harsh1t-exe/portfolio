// Utility to fetch GitHub projects and data
export async function fetchGitHubUser(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error('Failed to fetch GitHub user');
    return await response.json();
  } catch (error) {
    console.error('Error fetching GitHub user:', error);
    return null;
  }
}

export async function fetchGitHubRepos(username) {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/repos?sort=stars&per_page=100`
    );
    if (!response.ok) throw new Error('Failed to fetch GitHub repos');
    return await response.json();
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}

// Filter repos to show only important ones
export function filterAndFormatRepos(repos, pinnedRepos = []) {
  return repos
    .filter(repo => 
      !repo.fork && 
      repo.description && 
      (pinnedRepos.includes(repo.name) || repo.stargazers_count > 0)
    )
    .map(repo => ({
      id: repo.id,
      title: repo.name,
      description: repo.description,
      tags: repo.topics || [],
      github: repo.html_url,
      demo: repo.homepage || repo.html_url,
      stars: repo.stargazers_count,
      language: repo.language,
      url: repo.html_url,
    }))
    .slice(0, 10);
}
