function Card({
  badge,
  titulo,
  descricao,
  progresso,
  exibirProgresso = false,
  exibirBotao = false,
  textoBotao = 'Acessar',
  onBotaoClick,
  compacto = false,
}) {
  return (
    <div className="card">
      <div className="card__body">
        {badge && <span className="card__badge">{badge}</span>}
        <h3 className="card__title">{titulo}</h3>
        <p className="card__description">{descricao}</p>
        {exibirProgresso && progresso !== undefined && (
          <div className="card__progress">
            <div style={{ width: `${progresso}%` }} />
          </div>
        )}
      </div>
      {exibirBotao && (
        <button type="button" className="card__button" onClick={onBotaoClick}>
          {textoBotao}
        </button>
      )}
      {compacto && null}
    </div>
  );
}

export default Card;
