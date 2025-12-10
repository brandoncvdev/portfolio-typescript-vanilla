export const homeHTML = `
<section class="slide" id="home" aria-label="Inicio">
  <div class="center-page-content">
    <img class="me-image" src="./src/assets/yoo.jpg" alt="Foto de Brandon" />
    
    <div class="w-full text-center">
      <h1>
        Hola, soy Brandon 👋<br>
      </h1>

      <h2>
        Desarrollador JavaScript especializado en interfaces fluidas.
      </h2>

      <p class="muted">
        Angular · Ionic · Go · NestJS · Postgres · Docker · UI avanzada y animaciones
      </p>

      <p class="muted">
        Fullstack con enfoque de UI Engineer, construyendo sistemas productivos end-to-end
      </p>
    </div>


    <div class="row mt-10">
      <a id="cv"
        data-tip="Descargar CV"
        href="assets/docs/Brandon_castillo_Angular.pdf"
        download="cv.pdf"
        class="btn-transparent"
        data-label="Descargar CV"
        data-toast="Descargando CV..."
        data-type="link">
        <span class="icon-wrapper">
          <img class="icon-home" src="./src/assets/icons/file-solid-full.svg" alt="CV" />
        </span>
      </a>

      <button id="github"
        data-tip="Ver Git Hub"
        class="btn-transparent"
        data-label="Ver GitHub"
        data-toast="Redirigiendo a GitHub..."
        data-type="link">
        <span class="icon-wrapper">
          <img class="icon-home" src="./src/assets/icons/github.svg" alt="GitHub" />
        </span>
      </button>

      <button id="linkedin"
        data-tip="Ver LinkedIn"
        class="btn-transparent"
        data-label="Ver LinkedIn"
        data-toast="Redirigiendo a LinkedIn..."
        data-type="link">
        <span class="icon-wrapper">
          <img class="icon-home" src="./src/assets/icons/linkedin.png" alt="LinkedIn" />
        </span>
      </button>

      <a href="mailto:brandon@mapachedev.com"
        data-tip="Enviar email"
        class="btn-transparent"
        data-label="Enviar correo"
        data-toast="Abriendo correo..."
        data-type="email">
        <span class="icon-wrapper">
          <img class="icon-home" src="./src/assets/icons/message_purple.png" alt="Correo" />
        </span>
      </a>

      <button id="copy-email-btn"
        data-tip="Copiar correo"
        class="btn-transparent"
        data-label="Copiar correo"
        data-toast="Correo copiado ✅"
        data-type="copy">
        <span class="icon-wrapper">
          <img class="icon-home" src="./src/assets/icons/open-email.png" alt="Copiar correo" />
        </span>
      </button>
    </div>
  </div>
</section>
`;