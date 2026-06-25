function AuthLayout({ children }) {
  return (
    <div className="container">
      <div className="hero">
        <p>
          Transformando o futuro da educação.
          <span>App Aluno</span>
        </p>
      </div>
      <div className="formulario">
        <div>{children}</div>
      </div>
    </div>
  );
}

export default AuthLayout;
