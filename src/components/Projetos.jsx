const Projetos = () => {
  const projetos = [
    { id: 1, nome: "Site Loja", descricao: "Projeto simples" },
    { id: 2, nome: "Sistema Escolar", descricao: "Gerenciamento de alunos" }
  ];

  return (
    <div>
      <h2>Projetos</h2>
      {projetos.map((p) => (
        <div key={p.id}>
          <h3>{p.nome}</h3>
          <p>{p.descricao}</p>
        </div>
      ))}
    </div>
  );
};

export default Projetos;