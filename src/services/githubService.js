export async function buscarUsuarioGitHub(username) {
  const res = await fetch(`https://api.github.com/users/${username}`);

  if (!res.ok) {
    throw new Error(`Usuário "${username}" não encontrado ou erro na API.`);
  }

  return res.json();
}
