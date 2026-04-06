export function renderCard(user, repos,card) {
  card.innerHTML = `
    <div class="profile">
      <img src="${user.avatar_url}" alt="${user.login}" />
      <div class="info">
        <h2>${user.name ?? user.login}</h2>
        <p>${user.bio ?? 'Pas de biographie'}</p>
        <p>📦 ${user.public_repos} repos · 👥 ${user.followers} followers</p>
      </div>
    </div>
    <ul class="repos">
      ${repos.map(r => `
        <li>
            <div>
                <a href="${r.html_url}" target="_blank">${r.name}</a>
                <span>⭐ ${r.stargazers_count}</span>
            </div>
            <p>${r.description ?? 'Pas de Description'}</p>
        </li>
      `).join('')}
    </ul>
  `;
}