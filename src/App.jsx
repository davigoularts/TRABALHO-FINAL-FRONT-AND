import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import LayoutInterno from './components/LayoutInterno';
import LoginPage from './pages/LoginPage';
import CadastroUsuarioPage from './pages/CadastroUsuarioPage';
import CadastroDadosPage from './pages/CadastroDadosPage';
import RecuperarSenhaPage from './pages/RecuperarSenhaPage';
import NovaSenhaPage from './pages/NovaSenhaPage';
import DashboardPage from './pages/DashboardPage';
import DisciplinasPage from './pages/DisciplinasPage';
import PerfilPage from './pages/PerfilPage';
import TutorIAPage from './pages/TutorIAPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<CadastroUsuarioPage />} />
        <Route path="/cadastro/dados" element={<CadastroDadosPage />} />
        <Route path="/recuperar-senha" element={<RecuperarSenhaPage />} />
        <Route path="/nova-senha" element={<NovaSenhaPage />} />

        <Route element={<LayoutInterno />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/disciplinas" element={<DisciplinasPage />} />
          <Route path="/perfil" element={<PerfilPage />} />
          <Route path="/tutoria" element={<TutorIAPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
