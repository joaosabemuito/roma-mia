import './App.css';
import Header from './components/Header';
import Sobre from './components/Sobre';
import Cardapio from './components/Cardapio';
import Galeria from './components/Galeria';
import Contato from './components/Contato';
import Footer from './components/Footer';
import carbonaraImg from './assets/carbonara.png';
import cacioImg from './assets/cacio.png';
import tiramissuImg from './assets/tiramissu.png';
import CardapioCompleto from './pages/CardapioCompleto';

const App = () => {
  // Lista de pratos enviada via PROPS para o componente Cardapio (páginas 20-22 da apostila)
  if (window.location.pathname.replace(/\/$/, '') === '/cardapio') {
  return <CardapioCompleto />;
}
  }
  const pratosPrincipais = [
    {
      id: 1,
      categoria: "PRATO PRINCIPAL",
      nome: "Spaghetti Carbonara",
      imagem:carbonaraImg,
      preco: "R$ 58,00",
      descricao: "O clássico romano que conquista à primeira garfada. Spaghetti envolvido em um creme delicado feito com gemas frescas, Pecorino Romano, pimenta-preta e guanciale crocante.",
      selo: " Receita da Nonna — sem creme de leite"
    },
    {
      id: 2,
      categoria: "PRATO PRINCIPAL",
      nome: "Cacio e Pepe",
            imagem:cacioImg,

      preco: "R$ 52,00",
      descricao: "Poucos ingredientes, muito sabor e aquele segredo que passa de geração em geração. Tonnarelli fresca, Pecorino Romano e pimenta-preta tostada, unidos em uma emulsão cremosa e irresistível.",
      selo: "O sabor simples das receitas de família"
    },
    {
      id: 3,
      categoria: "SOBREMESA",
      nome: "Tiramisù Tradicional",
                  imagem:tiramissuImg,

      preco: "R$ 28,00",
      descricao: "Uma sobremesa para terminar a refeição com carinho. Savoiardi delicadamente embebidos em espresso, creme aveludado de mascarpone e cacau puro 70%, preparados em camadas.",
      selo: "Feito artesanalmente, como na casa da Nonna"
    }
  ];

  return (
    <div className="app-container">
      <Header />
      <Sobre />
      <Cardapio pratos={pratosPrincipais} />
      <Galeria />
      <Contato />
      <Footer />
    </div>
  );
};

export default App;