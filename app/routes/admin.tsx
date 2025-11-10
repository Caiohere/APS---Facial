// app/routes/admin.tsx
import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router';
import WebcamCapture from '../components/WebcamCapture';
import ProtectedRoute from '../components/ProtectedRoute';
import { useAuth } from '../context/AuthContext';
import Webcam from 'react-webcam';

const API_URL = 'http://20.151.71.208:8000';

function AdminContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const webcamRef = useRef<Webcam>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const [nome, setNome] = useState('');
  const [nivelAcesso, setNivelAcesso] = useState('1');

  const b64toBlob = (b64Data: string, contentType = '', sliceSize = 512) => {
    const byteCharacters = atob(b64Data);
    const byteArrays = [];
    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      const slice = byteCharacters.slice(offset, offset + sliceSize);
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }
    return new Blob(byteArrays, { type: contentType });
  };

  const handleRegistration = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nome || !nivelAcesso) {
      setStatusMessage('Erro: Preencha todos os campos.');
      return;
    }
    setIsLoading(true);
    setStatusMessage('Capturando e processando imagem...');

    const imageSrcB64 = webcamRef.current?.getScreenshot();
    if (!imageSrcB64) {
      setStatusMessage('Erro: Não foi possível capturar a imagem.');
      setIsLoading(false);
      return;
    }

    const b64Data = imageSrcB64.split(',')[1];
    const imageBlob = b64toBlob(b64Data, 'image/jpeg');

    const formData = new FormData();
    formData.append('file', imageBlob, 'registro.jpg');
    formData.append('nome', nome);
    formData.append('nivel', nivelAcesso);

    try {
      const response = await fetch(`${API_URL}/registrar`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (!response.ok) {
        setStatusMessage(`Erro: ${data.detail || 'Falha no registro.'}`);
      } else {
        setStatusMessage(`Sucesso: Usuário '${data.nome}' registrado com ID ${data.id}.`);
        setNome('');
        setNivelAcesso('1');
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      setStatusMessage('Erro de conexão com a API.');
    } finally {
      setIsLoading(false);
    }
  }, [webcamRef, nome, nivelAcesso]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleBack = () => {
    navigate('/nivel3');
  };

  return (
    <div className="access-panel" style={{ maxWidth: '600px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
        <button 
          className="btn btn-secondary" 
          onClick={handleBack}
          style={{ width: 'auto', padding: '0.5em 1em' }}
        >
          ← Voltar
        </button>
        <h1 style={{ margin: 0, flex: 1, textAlign: 'center' }}>Painel Admin</h1>
        <button 
          className="btn btn-secondary" 
          onClick={handleLogout}
          style={{ width: 'auto', padding: '0.5em 1em' }}
        >
          Sair
        </button>
      </div>

      <div style={{ 
        background: 'rgba(139, 92, 246, 0.1)', 
        padding: '1rem', 
        borderRadius: '8px', 
        marginBottom: '1.5rem',
        border: '1px solid #8b5cf6'
      }}>
        <p style={{ margin: 0, color: '#c4b5fd' }}>
          👤 <strong>Logado como:</strong> {user?.nome} (Nível {user?.nivel_acesso})
        </p>
      </div>

      <p style={{ marginBottom: '1.5rem', color: '#a0aec0' }}>
        Área restrita para cadastro de novos usuários no sistema biométrico.
      </p>
      
      <WebcamCapture ref={webcamRef} />
      
      <form className="admin-form" onSubmit={handleRegistration}>
        <div className="form-group">
          <label htmlFor="nome">Nome Completo</label>
          <input 
            type="text" 
            id="nome" 
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="nivel_acesso">Nível de Permissão</label>
          <select 
            id="nivel_acesso" 
            value={nivelAcesso}
            onChange={(e) => setNivelAcesso(e.target.value)}
            required
          >
            <option value="1">Nível 1 - Acesso Geral</option>
            <option value="2">Nível 2 - Diretor</option>
            <option value="3">Nível 3 - Ministro</option>
          </select>
        </div>
        
        <button 
          type="submit"
          className="btn" 
          disabled={isLoading}
        >
          {isLoading ? 'PROCESSANDO...' : 'REGISTRAR NOVO USUÁRIO'}
        </button>
      </form>

      {statusMessage && (
        <p className={`status-message ${statusMessage.startsWith('Erro') ? 'error' : 'success'}`}>
          {statusMessage}
        </p>
      )}
    </div>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute requiredLevel={3}>
      <AdminContent />
    </ProtectedRoute>
  );
}