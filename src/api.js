import { renderCard } from "./ui.js";

export async function fetchGit(username,loader,status,card) {
  controller?.abort();
  controller = new AbortController();

  try {
    loader.classList.remove('hidden');
    status.textContent = '';
    card.innerHTML = '';

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { signal: controller.signal }),
      fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=5`, { signal: controller.signal })
    ]);

    if (userRes.status === 404) {
      status.textContent = 'Utilisateur introuvable.';
      return;
    }
    if (!userRes.ok) throw new Error(`HTTP ${userRes.status}`);
    if (!reposRes.ok) throw new Error(`HTTP ${reposRes.status}`);

    const user  = await userRes.json();
    const repos = await reposRes.json();

    renderCard(user, repos,card);

  } catch (err) {
    if (err.name === 'AbortError') return;
    status.textContent = 'Une erreur est survenue.';
    console.error(err);
  } finally {
    loader.classList.add('hidden');
  }
}

export function handleSearch(input,loader,status,card) {
  const val = input.value.trim();
  if (val) fetchGit(val,loader,status,card);
}

let controller = null;