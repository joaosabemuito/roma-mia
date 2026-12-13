const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-coluna">
          <h3>RESTAURANTE ROMA MIA</h3>
          <p>Trazendo os aromas, as cores e o calor de Roma para você compartilhar momentos inesquecíveis ao redor da boa mesa.</p>
          <p><strong>Horário de Funcionamento:</strong><br />
          Terça a Domingo: 18h30 às 23h30<br />
          Sábados e Domingos: almoço das 12h às 16h</p>
        </div>

        <div className="footer-coluna">
          <h3>NAVEGAÇÃO</h3>
          <ul>
            <li><a href="#inicio">Início</a></li>
            <li><a href="#sobre">Nossa História</a></li>
            <li><a href="#cardapio">Nosso Cardápio</a></li>
            <li><a href="#contato">Fale Conosco</a></li>
          </ul>
        </div>

        <div className="footer-coluna">
          <h3>LOCALIZAÇÃO</h3>
          <p>Rua Filinto Müller, 1790 - Canaã I <br />Dourados - MS</p>
          <p><strong>Reservas:</strong> (67) 6767-6767</p>
        </div>
      </div>

      <div className="footer-rodape">
        <p>Desenvolvido por: Fernanda Soares, Joao Haroldo e Julia Cano</p>
      </div>
    </footer>
  );
};

export default Footer;