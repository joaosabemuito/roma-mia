import imagem from '../assets/imagem.png';
import galeria1 from '../assets/galeria1.png';
import galeria2 from '../assets/galeria2.png';
import galeria3 from '../assets/galeria3.png';







const Galeria = () => {
  return (
    <section className="galeria-container">
      <div className="galeria-header">
        <span className="subtitulo">MOMENTOS & AMBIENTE</span>
        <h2>Galeria de Fotos</h2>
      </div>
      <div className="galeria-grid">
        <div className="galeria-item"><img src={galeria1} alt="Foto 1" /></div>
        <div className="galeria-item"><img src={galeria2} alt="Foto 2" /></div>
        <div className="galeria-item"><img src={galeria3} alt="Foto 3" /></div>
        <div className="galeria-item"><img src={galeria1} alt="Foto 4" /></div>
      </div>
    </section>
  );
};

export default Galeria;