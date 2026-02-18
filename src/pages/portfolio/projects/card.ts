export const createProjectCard = (p: any) => {
  const tags = p.stack
    .map((s: string) => `<span class="chip">${s}</span>`)
    .join('');

  const tagline = p.tagline
    ? `<p class="tagline">${p.tagline}</p>`
    : '';

  const role = p.role
    ? `<p class="role">${p.role}</p>`
    : '';

  const status = p.status
    ? `<span class="status">${p.status}</span>`
    : '';

  return `
    <article class="card" data-name="${p.name}">
      <h3>${p.name}</h3>
      ${tagline}
      <p class="desc">${p.desc}</p>
      <div class="tags">${tags}</div>

      <div class="meta">
        ${role}
        ${status}
      </div>
    </article>
  `;
};
