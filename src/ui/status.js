/**
 * Renders validation status into the panel.
 * @param {HTMLElement} root
 * @param {import('../validation/validator.js').ValidationResult} validation
 */
export function renderStatus(root, validation) {
  const statusClass = validation.isValid ? 'status--valid' : 'status--invalid';
  const statusText = validation.isValid ? 'Válido' : 'Inválido';

  const invalidList =
    validation.invalidPlanes.length === 0
      ? ''
      : `<ul class="status__list">
          ${validation.invalidPlanes
            .map(
              (p) =>
                `<li><span class="status__plane">${p.id}</span> — ${p.issues.join('; ')}</li>`
            )
            .join('')}
        </ul>`;

  root.innerHTML = `
    <h2 class="panel__label">Validação</h2>
    <div class="status ${statusClass}">
      <span class="status__badge">${statusText}</span>
      <span class="status__conflicts">${validation.conflictCount} conflito${validation.conflictCount !== 1 ? 's' : ''}</span>
    </div>
    ${invalidList}
  `;
}