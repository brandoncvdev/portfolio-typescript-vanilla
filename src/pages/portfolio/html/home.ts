export const homeHTML = `
<section class="slide" id="home" aria-label="Inicio">
  <div class="portfolio-home">

    <img
      class="portfolio-home__avatar"
      src="yoo.jpg"
      alt="Foto de Brandon"
    />

    <div class="portfolio-home__intro">
      <h1 class="portfolio-home__name">
        Hola, soy Brandon <span aria-hidden="true">👋</span>
      </h1>

      <h2 class="portfolio-home__role">
        Desarrollador Full Stack, con la mira en la arquitectura de software.
      </h2>

      <p class="portfolio-home__stack">
        Angular · React · TypeScript · Go · Node.js · PostgreSQL · Docker
      </p>

      <p class="portfolio-home__bio">
        Más de seis años haciendo software que la gente usa todos los días, del frontend al servidor.
      </p>
    </div>

    <div class="portfolio-home__links">
      <a
        id="cv"
        class="btn-transparent"
        href="cv-brandon-castillo.pdf"
        download="CV_Brandon_Castillo.pdf"
        data-tip="Descargar CV"
        data-label="Descargar CV"
        data-toast="Descargando CV..."
        data-type="link"
        aria-label="Descargar CV">
        <span class="icon-wrapper">
          <img class="icon-home" src="icons/file-solid-full.svg" alt="" aria-hidden="true" />
        </span>
        <span class="portfolio-home__link-label" aria-hidden="true">CV</span>
      </a>

      <button
        id="github"
        class="btn-transparent"
        data-tip="Ver GitHub"
        data-label="Ver GitHub"
        data-toast="Redirigiendo a GitHub..."
        data-type="link"
        aria-label="Ver GitHub">
        <span class="icon-wrapper">
          <img class="icon-home" src="icons/github.svg" alt="" aria-hidden="true" />
        </span>
        <span class="portfolio-home__link-label" aria-hidden="true">GitHub</span>
      </button>

      <button
        id="linkedin"
        class="btn-transparent"
        data-tip="Ver LinkedIn"
        data-label="Ver LinkedIn"
        data-toast="Redirigiendo a LinkedIn..."
        data-type="link"
        aria-label="Ver LinkedIn">
        <span class="icon-wrapper">
          <img class="icon-home" src="icons/linkedin.png" alt="" aria-hidden="true" />
        </span>
        <span class="portfolio-home__link-label" aria-hidden="true">LinkedIn</span>
      </button>

      <a
        href="mailto:brandon@mapachedev.com"
        class="btn-transparent"
        data-tip="Enviar email"
        data-label="Enviar correo"
        data-toast="Abriendo correo..."
        data-type="email"
        aria-label="Enviar correo">
        <span class="icon-wrapper">
          <img class="icon-home" src="icons/message_purple.png" alt="" aria-hidden="true" />
        </span>
        <span class="portfolio-home__link-label" aria-hidden="true">Correo</span>
      </a>

      <button
        id="copy-email-btn"
        class="btn-transparent"
        data-tip="Copiar correo"
        data-label="Copiar correo"
        data-toast="Correo copiado ✅"
        data-type="copy"
        aria-label="Copiar correo">
        <span class="icon-wrapper">
          <img class="icon-home" src="icons/open-email.png" alt="" aria-hidden="true" />
        </span>
        <span class="portfolio-home__link-label" aria-hidden="true">Copiar correo</span>
      </button>
    </div>

  </div>
</section>
`;