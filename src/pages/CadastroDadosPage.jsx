import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';
import { useUsuario } from '../context/UsuarioContext';

function CadastroDadosPage() {
  const navigate = useNavigate();
  const { salvarDadosCadastro, dadosCadastro } = useUsuario();
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [erros, setErros] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();

    const novosErros = {};

    if (!nome.trim()) {
      novosErros.nome = 'Nome é obrigatório.';
    }

    if (!telefone.trim()) {
      novosErros.telefone = 'Telefone é obrigatório.';
    }

    if (!dataNascimento.trim()) {
      novosErros.dataNascimento = 'Data de nascimento é obrigatória.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      return;
    }

    salvarDadosCadastro({ nome, telefone, dataNascimento });
    navigate('/login');
  };

  if (!dadosCadastro.email) {
    return (
      <AuthLayout>
        <h1>Cadastro</h1>
        <p>Complete o passo 1 antes de continuar.</p>
        <p className="registre-se">
          <Link to="/cadastro">Voltar ao passo 1</Link>
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <h1>Cadastro</h1>
      <p>Passo 2 de 2 — Seus dados</p>
      <form onSubmit={handleSubmit}>
        <InputField
          label="Nome completo"
          type="text"
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Seu nome"
          erro={erros.nome}
        />
        <InputField
          label="Telefone"
          type="tel"
          name="telefone"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="(00) 00000-0000"
          erro={erros.telefone}
        />
        <InputField
          label="Data de nascimento"
          type="date"
          name="dataNascimento"
          value={dataNascimento}
          onChange={(e) => setDataNascimento(e.target.value)}
          erro={erros.dataNascimento}
        />
        <Botao type="submit">Finalizar cadastro</Botao>
      </form>
      <p className="registre-se">
        <Link to="/cadastro">Voltar ao passo 1</Link>
      </p>
    </AuthLayout>
  );
}

export default CadastroDadosPage;
