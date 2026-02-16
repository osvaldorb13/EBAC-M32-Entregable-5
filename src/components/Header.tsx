interface HeaderProps {
  onNavigate: (section: string) => void;
}

function Header({ onNavigate }: HeaderProps) {
  return (
    <header>
      <h1>Hound Express</h1>
      <section id="header">
        <a
          href="#header"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("header");
          }}
        >
          <img src="/img/logo-Hound_Express-bg-white.png" alt="Hound_Express" />
        </a>
        <nav>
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
    </header>
  );
}

export default Header;
