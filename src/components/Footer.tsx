interface FooterProps {
  onNavigate: (section: string) => void;
}

function Footer({ onNavigate }: FooterProps) {
  return (
    <footer>
      <section id="header">
        <a
          href="#header"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("header");
          }}
        >
          <img src="/img/logoAzulBlancoHE.png" alt="Hound_Express" />
        </a>
        <nav className="footer-nav">
          <ul>
            <a
              href="#header"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("header");
              }}
            >
              Inicio
            </a>
            <a
              href="#registro"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("registro");
              }}
            >
              Registro
            </a>
            <a
              href="#estado-general"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("estado-general");
              }}
            >
              Guías
            </a>
            <a
              href="#panel-estado"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("panel-estado");
              }}
            >
              Panel
            </a>
            <a
              href="#buscar-guias"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("buscar-guias");
              }}
            >
              Buscar
            </a>
          </ul>
        </nav>
      </section>
      <p>
        Copyright &#x000A9; 2025 Hound Express. Todos los derechos reservados.
      </p>
      <p>Osvaldo Felipe Rodríguez Bautista</p>
    </footer>
  );
}

export default Footer;
