export class IconEffects {
  initLayeredIcons() {
    // Buzz animations
    document.querySelectorAll<HTMLElement>('.icon-wrapper').forEach((wrap) => {
      wrap.style.setProperty('--buzz-duration', `${12 + Math.random() * 8}s`);
      wrap.style.setProperty('--buzz-delay', `${Math.random() * 8}s`);
    });

    // Float animations
    document
      .querySelectorAll<HTMLElement>('.icon-wrapper img, .icon-wrapper i')
      .forEach((img) => {
        img.style.setProperty('--float-amp', `${(-4 - Math.random() * 2).toFixed(1)}px`);
        img.style.setProperty('--float-duration', `${14 + Math.random() * 6}s`);
        img.style.setProperty('--float-delay', `${Math.random() * 6}s`);
      });
  }

  initIconInteractions() {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const showToast = (msg: string) => {
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = msg;
      toastContainer!.appendChild(el);
      setTimeout(() => el.remove(), 3000);
    };

    document.querySelectorAll<HTMLElement>('.btn-transparent').forEach((btn) => {
      const msg = btn.dataset.toast ?? '';

      if (btn.id === 'copy-email-btn') {
        btn.addEventListener('click', async () => {
          await navigator.clipboard.writeText('brandon@mapachedev.com');
          showToast(msg || 'Correo copiado');
        });
        return;
      }

      if (btn.id === 'linkedin') {
        btn.addEventListener('click', () => {
          setTimeout(() => {
            window.open('https://www.linkedin.com/in/brandon-castillo777/', '_blank');
            showToast(msg);
          }, 1000);
        });
      }

      if (btn.id === 'github') {
        btn.addEventListener('click', () => {
          setTimeout(() => {
            window.open('https://github.com/brandoncvdev', '_blank');
            showToast(msg);
          }, 1000);
        });
      }

      btn.addEventListener('click', () => showToast(msg));
    });
  }
}
