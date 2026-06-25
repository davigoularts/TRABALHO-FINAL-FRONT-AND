import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { useUsuario } from '../context/UsuarioContext';

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function LoginPage() {
  const navigate = useNavigate();
  const { login, dadosCadastro } = useUsuario();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const novosErros = {};

    if (!email.trim()) {
      novosErros.email = 'E-mail é obrigatório.';
    } else if (!validarEmail(email)) {
      novosErros.email = 'E-mail inválido.';
    }

    if (!senha.trim()) {
      novosErros.senha = 'Senha é obrigatória.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      return;
    }

    login({
      nome: dadosCadastro.nome || email.split('@')[0],
      email,
      telefone: dadosCadastro.telefone || '',
      dataNascimento: dadosCadastro.dataNascimento || '',
    });

    navigate('/dashboard');
  };

  return (
    <AuthLayout>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <InputField
          label="E-mail"
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          erro={erros.email}
        />
        <InputField
          label="Senha"
          type="password"
          name="senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Digite sua senha"
          erro={erros.senha}
          labelExtra={
            <Link to="/recuperar-senha">Esqueceu a senha?</Link>
          }
        />
        <Botao type="submit">Entrar</Botao>
      </form>
      <p className="registre-se">
        Não tem conta? <Link to="/cadastro">Registre-se</Link>
      </p>
    </AuthLayout>
  );
}

export default LoginPage;
