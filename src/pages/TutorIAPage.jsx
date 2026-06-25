import { useEffect, useState } from 'react';
import { buscarUsuarioGitHub } from '../services/githubService';

function TutorIAPage() {
  const [username, setUsername] = useState('lucasbeskow');
  const [busca, setBusca] = useState('lucasbeskow');
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    let cancelado = false;

    async function carregarDados() {
      setCarregando(true);
      setErro(null);
      setDados(null);

      try {
        const resultado = await buscarUsuarioGitHub(username);

        if (!cancelado) {
          setDados(resultado);
        }
      } catch (err) {
        if (!cancelado) {
          setErro(err.message || 'Erro ao buscar dados.');
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    return () => {
      cancelado = true;
    };
  }, [username]);

  const handleBuscar = (event) => {
    event.preventDefault();

    if (!busca.trim()) {
      setErro('Informe um usuário do GitHub.');
      return;
    }

    setUsername(busca.trim());
  };

  return (
    <>
      <div className="welcome">
        <h2>TutorIA</h2>
        <p>Assistente virtual conectado à GitHub API.</p>
      </div>

      <form className="tutoria__busca" onSubmit={handleBuscar}>
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Usuário do GitHub"
        />
        <button type="submit">Buscar</button>
      </form>

      {carregando && (
        <p className="tutoria__status">Carregando dados do TutorIA...</p>
      )}

      {!carregando && erro && (
        <p className="tutoria__status tutoria__status--erro">{erro}</p>
      )}

      {!carregando && !erro && dados && (
        <div className="tutoria__resultado">
          <img
            className="tutoria__avatar"
            src={dados.avatar_url}
            alt={`Avatar de ${dados.name || dados.login}`}
          />
          <div className="tutoria__info">
            <h3>{dados.name || dados.login}</h3>
            <p>@{dados.login}</p>
            {dados.bio && <p>{dados.bio}</p>}
            <p>
              Repositórios públicos: {dados.public_repos} · Seguidores:{' '}
              {dados.followers}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default TutorIAPage;
