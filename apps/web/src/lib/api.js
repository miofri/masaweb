const API_BASE_URL = '/api/v1';

/**
 * Fetch a public list from the API.
 * Relative URLs allow Vite's development proxy and Express production hosting
 * to use the same frontend code, with no CORS configuration required.
 */
async function fetchList(path, signal) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    signal,
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error('The server did not return a list');
  }

  return result.data;
}

export function fetchProjects(signal) {
  return fetchList('/projects', signal);
}

export function fetchTeam(signal) {
  return fetchList('/team', signal);
}
