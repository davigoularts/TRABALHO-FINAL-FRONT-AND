import DisciplinaCard from '../components/DisciplinaCard';
import { disciplinas } from '../services/disciplinasData';

function DisciplinasPage() {
  return (
    <>
      <div className="welcome">
        <h2>Disciplinas</h2>
        <p>Acompanhe o progresso das suas matérias.</p>
      </div>

      {disciplinas.map((disciplina) => (
        <DisciplinaCard key={disciplina.id} disciplina={disciplina} />
      ))}
    </>
  );
}

export default DisciplinasPage;
