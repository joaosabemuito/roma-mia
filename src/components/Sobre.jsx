import imagem from '../assets/logo.png';

const Sobre = () => {
  return (
    <section className="sobre-container" id="sobre">
      <div className="sobre-imagem">
        <img src={imagem} alt="Ambiente do Roma Mia" className="img-destaque" />
        
      </div>

      <div className="sobre-conteudo">
        <span className="subtitulo">NOSSA HISTÓRIA</span>
        <h2>Aconchego e sabor das tradicionais cantinas romanas</h2>
        <p>
          A Roma Mia nasceu de uma lembrança simples: aquela sensação de chegar na casa da avó e saber que, antes mesmo de perguntar, já tinha alguma coisa gostosa esperando na mesa.
        </p>
        <p>
         Na Roma Mia, cada prato carrega um pouquinho desse carinho. A massa feita com cuidado, o molho preparado sem pressa e aquele sabor que lembra comida de família.
        </p>

        <div className="sobre-stats">
          <div className="stat-item">
          </div>
          <div className="stat-item">
          </div>
          <div className="stat-item">
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;