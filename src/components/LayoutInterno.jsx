import { Navigate, Outlet } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';
import Header from './Header';

function LayoutInterno() {
  const { isAuthenticated } = useUsuario();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dashboard">
      <Header />
      <div className="dashboard__container">
        <Outlet />
      </div>
    </div>
  );
}

export default LayoutInterno;
