import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { useUsuario } from '../context/UsuarioContext';

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function CadastroUsuarioPage() {
  const navigate = useNavigate();
  const { salvarDadosCadastro } = useUsuario();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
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

    salvarDadosCadastro({ email, senha });
    navigate('/cadastro/dados');
  };

  return (
    <AuthLayout>
      <h1>Cadastro</h1>
      <p>Passo 1 de 2 — Crie sua conta</p>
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
          placeholder="Mínimo 6 caracteres"
          erro={erros.senha}
        />
        <InputField
          label="Confirmar senha"
          type="password"
          name="confirmarSenha"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          placeholder="Repita a senha"
          erro={erros.confirmarSenha}
        />
        <Botao type="submit">Continuar</Botao>
      </form>
      <p className="registre-se">
        Já tem conta? <Link to="/login">Faça login</Link>
      </p>
    </AuthLayout>
  );
}

export default CadastroUsuarioPage;
