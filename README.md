# App Aluno — React SPA

Portabilidade da aplicação estática **App Aluno** para uma Single Page Application em React, desenvolvida como Trabalho Final (N3) — Front-end.

## Tecnologias

- Vite + React (JavaScript)
- react-router-dom
- Context API
- fetch nativo

## Estrutura do projeto

```
src/
├── components/   # InputField, Botao, Card, Sidebar, Header, DisciplinaCard, ...
├── pages/        # Telas/rotas da aplicação
├── context/      # UsuarioContext.jsx
├── services/     # githubService.js, disciplinasData.js
├── App.jsx
├── main.jsx
└── index.css
```

## Como executar

```bash
# 1. Instalar dependências
npm install

# 2. Executar em modo de desenvolvimento
npm run dev

# 3. Build de produção
npm run build
```

Acesse `http://localhost:5173` após executar `npm run dev`.

## Rotas

| Rota | Descrição |
|------|-----------|
| `/login` | Login com redirecionamento ao Dashboard |
| `/cadastro` | Cadastro — passo 1 |
| `/cadastro/dados` | Cadastro — passo 2 |
| `/recuperar-senha` | Recuperação de senha |
| `/nova-senha` | Definição de nova senha |
| `/dashboard` | Dashboard (protegida) |
| `/disciplinas` | Lista de disciplinas (protegida) |
| `/perfil` | Perfil do usuário (protegida) |
| `/tutoria` | TutorIA com consumo de API (protegida) |

## Fluxo sugerido para teste

1. Acesse `/cadastro` e preencha os dois passos do cadastro.
2. Faça login em `/login` com o e-mail cadastrado.
3. Navegue pelas telas internas pelo menu.
4. Em `/tutoria`, busque um usuário do GitHub (ex.: `lucasbeskow`).
