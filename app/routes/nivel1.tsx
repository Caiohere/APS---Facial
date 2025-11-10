// app/routes/nivel1.tsx
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';
import ProtectedRoute from '../components/ProtectedRoute';

function Nivel1Content() {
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
        background: 'rgba(56, 161, 105, 0.1)', 
        border: '2px solid #38a169', 
        borderRadius: '8px', 
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, color: '#38a169' }}>Nível 1 - Acesso Geral</h2>
        <p><strong>Bem-vindo(a):</strong> {user?.nome}</p>
        <p><strong>ID:</strong> {user?.id}</p>
        <p><strong>Nível de Permissão:</strong> {user?.nivel_acesso}</p>
      </div>

      <div style={{ textAlign: 'left', background: '#2d3748', padding: '1.5rem', borderRadius: '8px' }}>
        <h3 style={{ marginTop: 0 }}>📋 Informações Disponíveis</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>Acesso a documentos públicos do Ministério</li>
          <li>Consulta de relatórios ambientais gerais</li>
          <li>Visualização de dados não classificados</li>
          <li>Acesso a áreas comuns do edifício</li>
        </ul>
        
        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1rem', 
          background: 'rgba(255, 193, 7, 0.1)', 
          border: '1px solid #ffc107',
          borderRadius: '6px'
        }}>
          <p style={{ margin: 0, color: '#ffc107' }}>
            ⚠️ <strong>Aviso:</strong> Você não tem permissão para acessar informações classificadas ou áreas restritas.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Nivel1() {
  return (
    <ProtectedRoute requiredLevel={1}>
      <Nivel1Content />
    </ProtectedRoute>
  );
}