import { Brand } from './Icon.jsx';
import Icon from './Icon.jsx';

const FOOTER_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#jaguar', label: 'Conoce al jaguar' },
  { href: '#monitoreo', label: 'Centro de monitoreo' },
  { href: '#explora', label: 'Expedición virtual' },
  { href: '#juegos', label: 'Juegos' },
  { href: '#conservacion', label: 'Conservación' },
];

const CREDITS = [
  ['Jaguar en vegetación', 'Ben P · Wikimedia Commons · CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Panthera_onca_136638287.jpg'],
  ['Retrato de jaguar', 'MauMirror · Wikimedia Commons · CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jaguar_(Pathera_onca).jpg'],
  ['Madre y cría', 'Luciano Massa · Wikimedia Commons · CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Panthera_onca_-_Luciano_Massa_-_722009834.jpeg'],
  ['Jaguar en árbol', 'Molnár Tamás Photography · Wikimedia Commons · CC0', 'https://commons.wikimedia.org/wiki/File:Pexels-molnartamasphotography-18582157.jpg'],
  ['Pareja de jaguares', 'Alejandroalmendrasa · Wikimedia Commons · CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:On%C3%A7a-pintada-PE_Encontro_das_%C3%81guas-Alejandroalmendrasa(001).jpeg'],
  ['Bosque de Tena', 'Jay · Wikimedia Commons · CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Amazon_Rainforest_in_Tena,_Ecuador.jpg'],
  ['Fauna y paisajes', 'Fotografías de referencia de Wikimedia Commons (créditos en cada archivo original)', 'https://commons.wikimedia.org/'],
  ['Mapa base', 'geoBoundaries · ECU ADM1 · CC0 1.0', 'https://www.geoboundaries.org/'],
  ['Estado global', 'Lista Roja de la UICN · Panthera onca, Casi Amenazado (2016)', 'https://www.iucnredlist.org/species/15953/123791436'],
  ['Estado en Ecuador y plan nacional', 'WCS Ecuador y Plan de Acción para la Conservación del Jaguar 2022-2031', 'https://wwflac.awsassets.panda.org/downloads/plan_jaguar_2021_pc___15_junio_corregido.pdf'],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <Brand footer href="#inicio" />
          <p className="footer-brand__phrase">
            Cada huella cuenta. <em>Cada bosque importa.</em>
          </p>
          <p className="footer-brand__text">
            Plataforma educativa para descubrir, comprender y proteger al jaguar ecuatoriano desde la ciencia,
            la tecnología y el territorio.
          </p>
          <p className="footer-source-note"><em>Panthera onca</em> · Casi Amenazado (UICN)</p>
        </div>

        <nav className="footer-col" aria-label="Secciones de YAGUARÍ">
          <h4>Secciones</h4>
          {FOOTER_LINKS.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="footer-col">
          <h4>Transparencia</h4>
          <p className="footer-source-note">
            Las visualizaciones del Centro de monitoreo son demostrativas: no representan animales reales ni
            ubicaciones exactas.
          </p>
          <p className="footer-source-note">
            Nunca publicamos coordenadas de fauna silvestre. Los mapas muestran regiones amplias.
          </p>
          <span className="footer-badge"><Icon name="i-lock" /> Privacidad de fauna</span>
        </div>

        <div className="footer-col footer-col--credits">
          <h4>Fuentes y créditos</h4>
          <details className="footer-credits">
            <summary>Ver imágenes y referencias <Icon name="i-chevron" /></summary>
            <ul>
              {CREDITS.map(([name, credit, url]) => (
                <li key={name}>
                  <strong>{name}:</strong>{' '}
                  <a href={url} target="_blank" rel="noopener noreferrer">{credit} <Icon name="i-external" /></a>
                </li>
              ))}
            </ul>
          </details>
          <p className="footer-source-note">
            YAGUARÍ es un prototipo educativo independiente. No recibe denuncias ni datos personales.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="footer-disclaimer">
          <Icon name="i-info" />
          <p>
            <strong>Datos demostrativos:</strong> los recorridos, alertas, indicadores y registros del Centro de
            monitoreo son escenarios simulados con fines educativos. Si en el futuro se conectan fuentes reales,
            la información solo se integrará de forma agregada y protegida.
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {year} YAGUARÍ · Hecho con ciencia, diseño y conciencia ecológica.</span>
        <span className="footer-bottom__motto">Cada huella cuenta. Protejamos al jaguar.</span>
      </div>
    </footer>
  );
}
