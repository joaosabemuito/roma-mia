import imagemPadrao from '../assets/imagem.png';

const Cardapio = (props) => {
  return (
    <section className="cardapio-container" id="cardapio">
      <div className="cardapio-header">
        <span className="subtitulo">ESPECIALIDADES DA CASA</span>
        <h2>Pratos Mais Pedidos</h2>
        <p>Conheça os favoritos da nossa cantina. Cada receita respeita as regras milenares da culinária romana.</p>
      </div>

      <div className="cardapio-grid">
        {props.pratos.map((item) => (
          <div key={item.id} className="prato-card">
            <div className="card-imagem-wrapper">
              <span className="categoria-tag">{item.categoria}</span>
              {/* Usa a imagem do prato (item.imagem) ou a imagem padrão caso esteja vazia */}
              <img 
                src={item.imagem || imagemPadrao} 
                alt={item.nome} 
                className="prato-img" 
              />
            </div>
            <div className="card-info">
              <div className="prato-header">
                <h3>{item.nome}</h3>
                <span className="preco">{item.preco}</span>
              </div>
              <p className="descricao">{item.descricao}</p>
              <div className="selo-qualidade">
                <span>♥ {item.selo}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cardapio;