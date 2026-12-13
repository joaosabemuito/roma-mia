import imagem from '../assets/restaurante.png';

const Contato = () => {
  return (
    <section className="contato-container" id="contato">
      <div className="contato-info">
        <span className="subtitulo">FAÇA SUA RESERVA</span>
        <h2>Venha se Sentir em Casa</h2>
        
        <div className="detalhes-contato">
          <p><strong>Endereço:</strong> Rua Filinto Muller, 1790 - Canaã I, Dourados - MS</p>
          <p><strong>Reservas:</strong> (67) 96767-6767</p>
          <p><strong>Horário:</strong> Terça a Domingo: 18h30 às 23h30</p>
        </div>
      </div>

      <div className="contato-imagem">
        <img src={imagem} alt="Localização Roma Mia" />
      </div>
    </section>
  );
};

export default Contato;