import Card from './Card';

function DisciplinaCard({ disciplina }) {
  return (
    <Card
      badge={disciplina.badge}
      titulo={disciplina.titulo}
      descricao={disciplina.descricao}
      progresso={disciplina.progresso}
      exibirProgresso
      exibirBotao
      textoBotao="Continuar"
    />
  );
}

export default DisciplinaCard;
