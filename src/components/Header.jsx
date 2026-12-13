import imagem from '../assets/imagem.png';

const Header = () => {
  return (
    <header className="header-container">
      <nav className="navbar">
        <div className="logo-area">
          <h2>ROMA MIA</h2>
          <span>Restaurante Italiano</span>
        </div>
        <ul className="nav-links">
          <li><a href="#inicio">Início</a></li>
          <li><a href="#sobre">Sobre Nós</a></li>
          <li><a href="#cardapio">Cardápio</a></li>
          <li><a href="/cardapio">Cardápio Completo</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>

      <section className="hero-section" id="inicio">
        <div className="hero-overlay">
          <span className="badge">SABOR DE FAMÍLIA & TRADIÇÃO ITALIANA</span>
          <h1>Receitas que abraçam como a casa da nonna</h1>
          <p>
           Massas feitas com carinho, molhos preparados sem pressa e sabores inspirados nas receitas que atravessam gerações. Na Roma Mia, cada prato traz um pedacinho da Itália e aquele toque especial que só a comida de avó consegue ter.
          </p>
          <div className="hero-buttons">
          </div>
        </div>
      </section>
    </header>
  );
};

export default Header;