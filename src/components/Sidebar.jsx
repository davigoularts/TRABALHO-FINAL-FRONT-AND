import { useUsuario } from '../context/UsuarioContext';

function Sidebar() {
  const { usuario } = useUsuario();

  return (
    <h1 className="menu__title">
      App Aluno
      <span>Olá, {usuario?.nome || 'Aluno'}</span>
    </h1>
  );
}

export default Sidebar;
