function PratoCard({ item }) {

  return (

    <div className="prato-card">

      <div className="card-imagem-wrapper">

        <span className="categoria-tag">
          {item.categoria}
        </span>

        <img
          src={item.imagem}
          alt={item.nome}
          className="prato-img"
        />

      </div>

      <div className="card-info">

        <div className="prato-header">

          <h3>{item.nome}</h3>

          <span className="preco">
            R$ {item.preco.toFixed(2).replace('.', ',')}
          </span>

        </div>

        <p className="descricao">
          {item.descricao}
        </p>

      </div>

    </div>

  );

}

export default PratoCard;