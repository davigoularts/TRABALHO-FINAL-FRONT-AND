import { useUsuario } from '../context/UsuarioContext';

function PerfilPage() {
  const { usuario } = useUsuario();

  return (
    <>
      <div className="welcome">
        <h2>Perfil</h2>
        <p>Seus dados cadastrais no App Aluno.</p>
      </div>

      <div className="card">
        <div className="card__body">
          <span className="card__badge">Dados pessoais</span>
          <h3 className="card__title">{usuario?.nome}</h3>
          <div className="perfil__campo">
            <strong>Nome</strong>
            <span>{usuario?.nome || '—'}</span>
          </div>
          <div className="perfil__campo">
            <strong>E-mail</strong>
            <span>{usuario?.email || '—'}</span>
          </div>
          <div className="perfil__campo">
            <strong>Telefone</strong>
            <span>{usuario?.telefone || '—'}</span>
          </div>
          <div className="perfil__campo">
            <strong>Data de nascimento</strong>
            <span>{usuario?.dataNascimento || '—'}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default PerfilPage;
