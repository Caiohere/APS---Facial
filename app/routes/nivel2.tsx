// app/routes/nivel2.tsx
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import ProtectedRoute from '../components/ProtectedRoute';

function Nivel2Content() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="access-panel" style={{ maxWidth: '700px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>✅ Acesso Concedido</h1>
        <button className="btn btn-secondary" onClick={handleLogout} style={{ width: 'auto', padding: '0.5em 1em' }}>
          Sair
        </button>
      </div>
      
      <div style={{ 
        background: 'rgba(59, 130, 246, 0.1)', 
        border: '2px solid #3b82f6', 
        borderRadius: '8px', 
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, color: '#3b82f6' }}>Nível 2 - Diretores</h2>
        <p><strong>Bem-vindo(a):</strong> {user?.nome}</p>
        <p><strong>ID:</strong> {user?.id}</p>
        <p><strong>Nível de Permissão:</strong> {user?.nivel_acesso}</p>
        <p style={{ color: '#3b82f6', fontWeight: 'bold' }}>🎖️ Cargo: Diretor de Divisão</p>
      </div>

      <div style={{ textAlign: 'left', background: '#2d3748', padding: '1.5rem', borderRadius: '8px' }}>
        <h3 style={{ marginTop: 0 }}>📋 Informações Disponíveis</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>Acesso a todos os recursos do Nível 1</li>
          <li>Documentos classificados de divisões específicas</li>
          <li>Relatórios de monitoramento ambiental sensíveis</li>
          <li>Informações sobre substâncias controladas - Categoria B</li>
          <li>Acesso a salas de reuniões restritas</li>
          <li>Autorização para solicitar análises técnicas avançadas</li>
        </ul>
        
        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          background: 'rgba(239, 68, 68, 0.1)', 
          border: '1px solid #ef4444',
          borderRadius: '6px'
        }}>
          <p style={{ margin: 0, color: '#ef4444' }}>
            🔒 <strong>Restrição:</strong> Informações sobre toxinas de alto risco (Categoria A) requerem autorização de Nível 3.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Nivel2() {
  return (
    <ProtectedRoute requiredLevel={2}>
      <Nivel2Content />
    </ProtectedRoute>
  );
}