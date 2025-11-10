// app/components/ProtectedRoute.tsx
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredLevel?: number;
}

export default function ProtectedRoute({ children, requiredLevel }: ProtectedRouteProps) {
  const { user, isAuthenticated } = useAuth();

  // Se não está autenticado, redireciona para login
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Se tem nível requerido, verifica se o usuário tem permissão
  if (requiredLevel && user && user.nivel_acesso < requiredLevel) {
    return (
      <div className="access-panel" style={{ maxWidth: '600px', margin: '50px auto' }}>
        <h1 style={{ color: '#c53030' }}>❌ Acesso Negado</h1>
        <p style={{ fontSize: '1.2em', marginBottom: '2rem' }}>
          Você não tem permissão para acessar esta área.
        </p>
        <p style={{ color: '#a0aec0' }}>
          <strong>Seu nível:</strong> {user.nivel_acesso}<br />
          <strong>Nível necessário:</strong> {requiredLevel}
        </p>
        <button 
          className="btn btn-secondary" 
          onClick={() => window.location.href = '/'}
          style={{ marginTop: '1.5rem' }}
        >
          Voltar ao Início
        </button>
      </div>
    );
  }

  return <>{children}</>;
}