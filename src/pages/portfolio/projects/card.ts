export const createProjectCard = (p: any) => {
  const tags = p.stack
    .map((s: string) => `<span class="chip">${s}</span>`)
    .join('');

  const tagline = p.tagline
    ? `<p class="tagline" style="opacity:.75; font-size:.9rem; margin:.2rem 0;">${p.tagline}</p>`
    : '';

  const role = p.role
    ? `<p class="role" style="font-size:.85rem; opacity:.7;">${p.role}</p>`
    : '';

  const status = p.status
    ? `<span class="status" style="font-size:.75rem; color:var(--primary); opacity:.8;">${p.status}</span>`
    : '';

  const liveLink = p.links?.live
    ? `<a class="btn" href="${p.links.live}" target="_blank" rel="noopener">Demo</a>`
    : `<a class="btn" href="#" aria-disabled="true">Demo</a>`;

  const repoLink = p.links?.repo
    ? `<a class="btn ghost" href="${p.links.repo}" target="_blank" rel="noopener">Repo</a>`
    : `<a class="btn ghost" href="#" aria-disabled="true">Repo</a>`;

  return `
    <article class="card" data-name="${p.name}">
      <h3>${p.name}</h3>
      ${tagline}
      <p style="opacity:.9">${p.desc}</p>
      <div style="margin:.5rem 0; display:flex; gap:.4rem; flex-wrap:wrap">
        ${tags}
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:.5rem;">
        ${role}
        ${status}
      </div>
    </article>
  `;
}