import { createContext, useContext, useState } from 'react';

const UsuarioContext = createContext(null);

export function UsuarioProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [dadosCadastro, setDadosCadastro] = useState({});

  const login = (dadosUsuario) => {
    setUsuario(dadosUsuario);
  };

  const logout = () => {
    setUsuario(null);
  };

  const salvarDadosCadastro = (dados) => {
    setDadosCadastro((prev) => ({ ...prev, ...dados }));
  };

  const limparDadosCadastro = () => {
    setDadosCadastro({});
  };

  return (
    <UsuarioContext.Provider
      value={{
        usuario,
        dadosCadastro,
        login,
        logout,
        salvarDadosCadastro,
        limparDadosCadastro,
        isAuthenticated: !!usuario,
      }}
    >
      {children}
    </UsuarioContext.Provider>
  );
}

export function useUsuario() {
  const context = useContext(UsuarioContext);

  if (!context) {
    throw new Error('useUsuario deve ser usado dentro de UsuarioProvider');
  }

  return context;
}
