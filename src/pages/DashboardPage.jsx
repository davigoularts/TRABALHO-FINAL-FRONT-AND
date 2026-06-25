import { useUsuario } from '../context/UsuarioContext';
import Card from '../components/Card';
import { avisos, disciplinas } from '../services/disciplinasData';

function DashboardPage() {
  const { usuario } = useUsuario();
  const disciplinaDestaque = disciplinas[0];

  return (
    <>
      <div className="welcome">
        <h2>Olá, {usuario?.nome}!</h2>
        <p>Bem-vindo de volta ao App Aluno.</p>
      </div>

      <Card
        badge={disciplinaDestaque.badge}
        titulo={disciplinaDestaque.titulo}
        descricao={disciplinaDestaque.descricao}
        progresso={disciplinaDestaque.progresso}
        exibirProgresso
        exibirBotao
        textoBotao="Continuar"
      />

      <div className="card__group">
        {avisos.map((aviso) => (
          <Card
            key={aviso.id}
            titulo={aviso.titulo}
            descricao={aviso.descricao}
            compacto
          />
        ))}
      </div>
    </>
  );
}

export default DashboardPage;
