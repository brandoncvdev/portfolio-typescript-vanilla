import { Component } from 'mapachito';
import { trackService } from '../../core/services/track.service';

export class PrivacyComponent extends Component {
  render() {
    this.setHTML(`
      <div class="legal-page">
        <section class="legal">
          <a class="legal__back" id="legal-back" href="/home">← Volver al inicio</a>
          <h1>Política de Privacidad</h1>
          <p><strong>Última actualización:</strong> 16 de diciembre de 2025</p>

          <h2>1. Responsable del sitio</h2>
          <p>
            Este sitio web es operado por <strong>Brandon Castillo</strong>, bajo el nombre
            profesional <strong>MapacheDev</strong>.
          </p>
          <p>
            Para cualquier consulta relacionada con esta política o con el uso de datos personales,
            puedes escribir a:
            <a href="mailto:support@mapachedev.com">support@mapachedev.com</a>
          </p>

          <h2>2. Datos que se recopilan</h2>
          <p>
            Este sitio utiliza autenticación mediante Google.
            Al iniciar sesión, se recopila y almacena únicamente:
          </p>
          <ul>
            <li>Dirección de correo electrónico</li>
          </ul>
          <p>
            Adicionalmente, el sistema puede generar identificadores internos de uso técnico (IDs)
            que no contienen información personal directa y se utilizan únicamente para
            funcionamiento interno.
          </p>
          <p>No se almacenan nombres, fotografías ni otros datos personales del perfil de Google.</p>

          <h2>3. Finalidad del uso de datos</h2>
          <p>Los datos recopilados se utilizan exclusivamente para:</p>
          <ul>
            <li>Autenticación y control de acceso al sitio</li>
            <li>Identificación básica del usuario mediante email</li>
            <li>Funcionamiento técnico del portafolio</li>
          </ul>
          <p>No se utilizan para fines comerciales, publicitarios ni de marketing.</p>

          <h2>4. Analítica y tracking de uso</h2>
          <p>Este sitio implementa tracking básico de uso con fines exclusivamente analíticos.</p>
          <p>La información recopilada incluye:</p>
          <ul>
            <li>Páginas visitadas</li>
            <li>Nombre de la página o sección</li>
            <li>Tamaño de pantalla (resolución)</li>
            <li>Identificadores técnicos anónimos</li>
          </ul>
          <p>Interacciones con recursos, como:</p>
          <ul>
            <li>Descarga del CV</li>
            <li>Copiar dirección de correo</li>
            <li>Enviar correo electrónico</li>
            <li>Acceder a enlaces externos (por ejemplo, GitHub)</li>
          </ul>
          <p>
            Este tracking no se utiliza para perfilar usuarios, ni para publicidad,
            ni para compartir información con terceros.
          </p>

          <h2>5. Almacenamiento y seguridad</h2>
          <p>El correo electrónico puede almacenarse de forma segura para permitir el acceso continuo.</p>
          <p>Los datos técnicos y analíticos se utilizan únicamente para mejorar el sitio.</p>
          <p>No se venden ni se comparten datos con terceros.</p>

          <h2>6. Derechos del usuario</h2>
          <p>El usuario puede solicitar:</p>
          <ul>
            <li>Acceso a su información almacenada</li>
            <li>Eliminación de su correo electrónico y datos asociados</li>
          </ul>
          <p>
            Para ello, puede contactar a:
            <a href="mailto:support@mapachedev.com">support@mapachedev.com</a>
          </p>

          <h2>7. Cambios en esta política</h2>
          <p>
            Esta Política de Privacidad puede ser modificada o actualizada en cualquier momento
            para adaptarse a cambios técnicos, legales o funcionales del sitio.
          </p>
          <p>Las modificaciones se publicarán en esta misma página.</p>
        </section>
      </div>
    `);
  }

  onMount() {
    const back = this.el.querySelector<HTMLAnchorElement>('#legal-back');
    back?.addEventListener('click', () => {
      trackService.track('click', {
        category: 'mapachedev',
        section: 'privacy',
        element: 'back_link',
        label: 'go_to_home',
        source: 'legal'
      });
    });

    trackService.track('section_view', {
      category: 'mapachedev',
      section: 'privacy',
      source: 'initial_load'
    });
  }
}