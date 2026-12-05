function Cabecalho() {
  const curso = "Curso Técnico em Informática";
  const escola = "Colégio Técnico de Bom Jesus";

  return (
    <header className="bg-primary text-white py-4 mb-4">
      <div className="container">
        <span className="badge bg-light text-primary mb-2">React JS</span>
        <h1 className="h3 mb-1">{curso}</h1>
        <p className="mb-0">{escola}</p>
      </div>
    </header>
  );
}

export default Cabecalho;