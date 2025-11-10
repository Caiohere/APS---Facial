// app/routes/nivel3.tsx
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router';
import ProtectedRoute from '../components/ProtectedRoute';

function Nivel3Content() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="access-panel" style={{ maxWidth: '800px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 style={{ margin: 0 }}>✅ Acesso Total Concedido</h1>
        <button className="btn btn-secondary" onClick={handleLogout} style={{ width: 'auto', padding: '0.5em 1em' }}>
          Sair
        </button>
      </div>
      
      <div style={{ 
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))', 
        border: '2px solid #8b5cf6', 
        borderRadius: '8px', 
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, color: '#8b5cf6' }}>Nível 3 - Ministro do Meio Ambiente</h2>
        <p><strong>Bem-vindo(a):</strong> {user?.nome}</p>
        <p><strong>ID:</strong> {user?.id}</p>
        <p><strong>Nível de Permissão:</strong> {user?.nivel_acesso}</p>
        <p style={{ color: '#8b5cf6', fontWeight: 'bold', fontSize: '1.1em' }}>
          👑 Cargo: Ministro - Autoridade Máxima
        </p>
      </div>

      <div style={{ textAlign: 'left', background: '#2d3748', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
        <h3 style={{ marginTop: 0 }}>🔓 Acesso Irrestrito ao Cofre</h3>
        <ul style={{ lineHeight: '1.8' }}>
          <li>Acesso completo a todos os níveis anteriores</li>
          <li>Documentos ultra-secretos sobre toxinas Categoria A</li>
          <li>Informações sobre agentes biológicos de alto risco</li>
          <li>Dados de armas químicas desativadas</li>
          <li>Protocolos de resposta a ameaças pandêmicas</li>
          <li>Acesso ao cofre físico de segurança máxima</li>
          <li>Autorização para operações especiais</li>
          <li><strong>Acesso à página administrativa</strong> para gerenciar usuários</li>
        </ul>
      </div>

      <div style={{ 
        padding: '1.5rem', 
        background: 'rgba(220, 38, 38, 0.15)', 
        border: '2px solid #dc2626',
        borderRadius: '8px',
        marginBottom: '1.5rem'
      }}>
        <h3 style={{ marginTop: 0, color: '#dc2626' }}>⚠️ ALERTA DE SEGURANÇA MÁXIMA</h3>
        <p style={{ color: '#fca5a5', lineHeight: '1.6' }}>
          As informações contidas neste cofre são <strong>EXTREMAMENTE PERIGOSAS</strong> e podem causar 
          danos irreparáveis se mal utilizadas. O acesso a estes dados é monitorado e registrado. 
          Qualquer uso inadequado será investigado com o máximo rigor.
        </p>
      </div>

      <Link to="/admin" style={{ textDecoration: 'none' }}>
        <button className="btn" style={{ background: '#8b5cf6' }}>
          🔧 Acessar Painel Administrativo
        </button>
      </Link>
    </div>
  );
}

export default function Nivel3() {
  return (
    <ProtectedRoute requiredLevel={3}>
      <Nivel3Content />
    </ProtectedRoute>
  );
}