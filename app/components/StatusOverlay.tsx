import React from 'react';

// Função auxiliar para traduzir o nível de acesso
const getNivelAcessoLabel = (nivel: string | number): string => {
  switch (String(nivel)) {
    case '1':
      return 'Nível 1: Acesso Geral'; // [cite: 22]
    case '2':
      return 'Nível 2: Acesso de Diretor'; // [cite: 22]
    case '3':
      return 'Nível 3: Acesso de Ministro'; // [cite: 23]
    default:
      return `Nível ${nivel}`;
  }
};

const StatusOverlay = ({ result, onClose }) => {
  if (!result) return null;

  const isSuccess = result.status === 'sucesso'; //

  return (
    <div className="overlay-backdrop" onClick={onClose}>
      <div 
        className={`overlay-content ${isSuccess ? 'success' : 'failure'}`}
        onClick={(e) => e.stopPropagation()} // Impede que o clique feche o modal
      >
        {isSuccess ? (
          <>
            <h2>ACESSO PERMITIDO</h2>
            <p>Bem-vindo(a), <strong>{result.nome}</strong>.</p>
            <div className="user-info">
              <p>ID de Usuário: {result.id}</p>
              <p>{getNivelAcessoLabel(result.nivel_acesso)}</p>
            </div>
          </>
        ) : (
          <>
            <h2>ACESSO NEGADO</h2>
            <p>{result.mensagem}</p> {/* */}
          </>
        )}
        <button 
          className={`btn ${isSuccess ? '' : 'btn-secondary'}`} 
          onClick={onClose}
          style={{ marginTop: '2rem' }}
        >
          {isSuccess ? 'SAIR' : 'TENTAR NOVAMENTE'}
        </button>
      </div>
    </div>
  );
};

export default StatusOverlay;