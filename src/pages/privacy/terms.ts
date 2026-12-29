import { Component } from 'mapachito';
import { trackService } from '../../core/services/track.service';

export class TermsComponent extends Component {
  render() {
    this.setHTML(`
      <div class="legal-page">
        <section class="legal">
          <a class="legal__back" id="legal-back" href="/home">← Volver al inicio</a>
          <h1>Condiciones del Servicio</h1>
          <p><strong>Última actualización:</strong> 16 de diciembre de 2025</p>

          <h2>1. Propósito del sitio</h2>
          <p>
            Este sitio web tiene como finalidad mostrar el portafolio profesional de
            <strong>Brandon Castillo</strong>, incluyendo proyectos, experiencia, recursos
            y medios de contacto.
          </p>
          <p>
            El acceso mediante autenticación con Google es opcional y se utiliza para
            mejorar la experiencia del usuario.
          </p>

          <h2>2. Uso permitido</h2>
          <p>El usuario se compromete a:</p>
          <ul>
            <li>Utilizar el sitio de forma legal y respetuosa</li>
            <li>No intentar acceder a áreas restringidas de forma no autorizada</li>
            <li>No interferir con el funcionamiento técnico del sitio</li>
          </ul>

          <h2>3. Autenticación y disponibilidad</h2>
          <p>
            El acceso al sitio y sus funcionalidades se proporciona "tal cual",
            sin garantías de disponibilidad continua.
          </p>
          <p>El propietario del sitio se reserva el derecho de:</p>
          <ul>
            <li>Modificar funcionalidades</li>
            <li>Restringir accesos</li>
            <li>Suspender temporal o permanentemente el servicio</li>
          </ul>

          <h2>4. Analítica y seguimiento</h2>
          <p>
            El sitio puede recopilar información de uso con fines analíticos, incluyendo
            navegación, interacciones y descargas, con el único objetivo de entender
            cómo se utiliza el portafolio y mejorar su contenido.
          </p>
          <p>No se garantiza la conservación permanente de datos analíticos.</p>

          <h2>5. Limitación de responsabilidad</h2>
          <p>El propietario del sitio no se hace responsable por:</p>
          <ul>
            <li>Fallos técnicos</li>
            <li>Interrupciones del servicio</li>
            <li>Pérdida de datos</li>
            <li>Daños derivados del uso del sitio o de enlaces externos</li>
          </ul>

          <h2>6. Cambios en las condiciones</h2>
          <p>
            Estas Condiciones del Servicio pueden modificarse en cualquier momento,
            sin previo aviso, para ajustarse a cambios técnicos, legales o funcionales.
          </p>
          <p>El uso continuado del sitio implica la aceptación de las condiciones vigentes.</p>

          <h2>7. Legislación aplicable</h2>
          <p>
            Estas condiciones se rigen por la legislación aplicable en el país de
            operación del sitio.
          </p>
        </section>
      </div>
    `);
  }

  onMount() {
    const back = this.el.querySelector<HTMLAnchorElement>('#legal-back');
    back?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'terms',
        element: 'back_link',
        label: 'go_to_home',
        source: 'legal'
      });
    });

    trackService.track('section_view', {
      category: 'mapachedev',
      section: 'terms',
      source: 'initial_load'
    });
  }
}