import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';

function NovaSenhaPage() {
  const navigate = useNavigate();
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erros, setErros] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const novosErros = {};

    if (!senha.trim()) {
      novosErros.senha = 'Nova senha é obrigatória.';
    } else if (senha.length < 6) {
      novosErros.senha = 'Senha deve ter no mínimo 6 caracteres.';
    }

    if (!confirmarSenha.trim()) {
      novosErros.confirmarSenha = 'Confirmação de senha é obrigatória.';
    } else if (senha !== confirmarSenha) {
      novosErros.confirmarSenha = 'As senhas não coincidem.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      return;
    }

    navigate('/login');
  };

  return (
    <AuthLayout>
      <h1>Nova senha</h1>
      <p>Defina sua nova senha de acesso.</p>
      <form onSubmit={handleSubmit}>
        <InputField
          label="Nova senha"
          type="password"
          name="senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Mínimo 6 caracteres"
          erro={erros.senha}
        />
        <InputField
          label="Confirmar nova senha"
          type="password"
          name="confirmarSenha"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          placeholder="Repita a nova senha"
          erro={erros.confirmarSenha}
        />
        <Botao type="submit">Salvar nova senha</Botao>
      </form>
      <p className="registre-se">
        <Link to="/login">Voltar ao login</Link>
      </p>
    </AuthLayout>
  );
}

export default NovaSenhaPage;
