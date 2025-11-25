import Image from "next/image";

export default function ExploreItapetininga() {
  return (
    <div className="container">
  <div className="images-box">
    <div className="lugares-images">
      <img src="lagoa.png" alt="Lagoa da Chapadinha" />
      <img src="ginasio.png" alt="Pista de Skate" />
      <img src="prefeitura.png" alt="Prefeitura" />
      <img src="ponte.png" alt="Ponte dos Tropeiros" />
    </div>
  </div>

  <div className="text-box">
    <h1 className="titulo">Explore <span>ITAPETININGA</span></h1>

    <p><strong>Lagoa da Chapadinha</strong> — Um dos cenários naturais mais conhecidos e frequentados da cidade, ideal para passeios e caminhadas.</p>

    <p><strong>Pista de Skate (Ginásio Ayrton Senna)</strong> — Espaço moderno para prática esportiva e encontro da comunidade jovem.</p>

    <p><strong>Prefeitura de Itapetininga</strong> — Marco histórico e administrativo do município.</p>

    <p><strong>Ponte dos Tropeiros</strong> — Um dos cartões-postais que mantém viva a tradição tropeira da região.</p>
  </div>
</div>

   
  );
}
