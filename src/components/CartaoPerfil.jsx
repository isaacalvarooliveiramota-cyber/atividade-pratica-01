function CartaoPerfil() {
  const nome = "Álvaro Isaac Mota Oliveira";
  const turma = "3º Ano B";
  const recado = "Esta é a minha página de apresentação feita em React JS.";

  return (
    <main className="container my-4">
      <div className="alert alert-info" role="alert">
        Atividade Prática 01 - Desenvolvimento Web
      </div>

      <div className="row g-3">
        <div className="col-md-6">
          <div className="card p-3">
            <h2 className="h5">Cartão de Perfil</h2>
            <p className="mb-1"><strong>Nome:</strong> {nome}</p>
            <p className="mb-2"><strong>Turma:</strong> {turma}</p>
            <p className="mb-3">{recado}</p>
            <div>
              <button type="button" className="btn btn-primary me-2">Ver mais</button>
              <button type="button" className="btn btn-outline-secondary">Voltar</button>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card p-3">
            <h2 className="h5 mb-3">Deixe um recado</h2>
            <form>
              <div className="mb-3">
                <label className="form-label">Seu nome</label>
                <input type="text" className="form-control" placeholder="Escreva aqui" />
              </div>
              <button type="button" className="btn btn-success">Enviar</button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}

export default CartaoPerfil;