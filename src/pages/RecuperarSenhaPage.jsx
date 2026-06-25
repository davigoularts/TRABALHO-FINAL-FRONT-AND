import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import InputField from '../components/InputField';
import Botao from '../components/Botao';

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function RecuperarSenhaPage() {
  const [email, setEmail] = useState('');
  const [erros, setErros] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const novosErros = {};

    if (!email.trim()) {
      novosErros.email = 'E-mail é obrigatório.';
    } else if (!validarEmail(email)) {
      novosErros.email = 'E-mail inválido.';
    }

    setErros(novosErros);

    if (Object.keys(novosErros).length > 0) {
      return;
    }

    setEnviado(true);
  };

  return (
    <AuthLayout>
      <h1>Recuperar senha</h1>
      <p>Informe seu e-mail para receber o link de redefinição.</p>
      {enviado ? (
        <p className="formulario__erro" style={{ color: '#0f5830' }}>
          Link de recuperação enviado! Verifique sua caixa de entrada.
        </p>
      ) : (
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
          <Botao type="submit">Enviar</Botao>
        </form>
      )}
      <p className="registre-se">
        <Link to="/login">Voltar ao login</Link>
        {' · '}
        <Link to="/nova-senha">Já tenho o link</Link>
      </p>
    </AuthLayout>
  );
}

export default RecuperarSenhaPage;
