
import { useState, useEffect } from 'react';
import './CardapioCompleto.css';
import PratoCard from '../components/PratoCard';

function CardapioCompleto() {

  const [pratos, setPratos] = useState([]);
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('Todos');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // CARREGAR OS PRATOS DO JSON
  useEffect(() => {

    fetch('/data/pratos.json')

      .then(resposta => {

        if (!resposta.ok) {
          throw new Error('Erro ao carregar os pratos');
        }

        return resposta.json();

      })

      .then(dados => {
        setPratos(dados);
      })

      .catch(erro => {
        setErro(erro.message);
      })

      .finally(() => {
        setCarregando(false);
      });

  }, []);

  // FILTRAR OS PRATOS
  const pratosFiltrados = pratos.filter((item) => {

    const correspondeNome = item.nome
      .toLowerCase()
      .includes(busca.toLowerCase());

    const correspondeCategoria =
      categoria === 'Todos' || item.categoria === categoria;

    return correspondeNome && correspondeCategoria;

  });

  return (

    <div className="pagina-cardapio">

      <header className="cardapio-nav">

        <div className="logo-area">
          <h2>ROMA MIA</h2>
          <span>Restaurante Italiano</span>
        </div>

        <a href="/">Voltar ao início</a>

      </header>

      <section className="cardapio-banner">

        <span className="subtitulo">
          SABORES DA ITÁLIA
        </span>

        <h1>Nosso Cardápio</h1>

        <p>
          Descubra nossos pratos preparados
          com tradição, carinho e ingredientes especiais.
        </p>

      </section>

      <main className="cardapio-conteudo">

        <div className="titulo-cardapio">

          <h2>Explore nossos sabores</h2>

          <p>
            Encontre seu próximo prato favorito.
          </p>

        </div>

        {/* CAMPO DE PESQUISA */}

        <div className="area-busca">

          <input
            type="text"
            placeholder="Pesquisar pratos..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />

        </div>

        {/* FILTROS DE CATEGORIA */}

        <div className="filtros-categoria">

          <button onClick={() => setCategoria('Todos')}>
            Todos
          </button>

          <button onClick={() => setCategoria('Massas')}>
            Massas
          </button>

          <button onClick={() => setCategoria('Pratos Principais')}>
            Pratos Principais
          </button>

          <button onClick={() => setCategoria('Sobremesas')}>
            Sobremesas
          </button>

        </div>

        {/* APRESENTAÇÃO DOS PRATOS */}

        <div className="area-pratos">

          {carregando ? (

            <p>Carregando pratos...</p>

          ) : erro ? (

            <p>{erro}</p>

          ) : pratosFiltrados.length > 0 ? (

            pratosFiltrados.map((item) => (

              <PratoCard
                key={item.id}
                item={item}
              />

            ))

          ) : (

            <p className="mensagem-vazia">
              Nenhum prato encontrado.
            </p>

          )}

        </div>

      </main>

      <footer className="cardapio-footer">

        <p>© 2026 Roma Mia - Restaurante Italiano</p>

      </footer>

    </div>

  );

}

export default CardapioCompleto;
