// app/routes/_index.tsx
import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router';
import WebcamCapture from '../components/WebcamCapture';
import StatusOverlay from '../components/StatusOverlay';
import { useAuth } from '../context/AuthContext';
import Webcam from 'react-webcam';

const API_URL = 'http://20.151.71.208:8000';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const webcamRef = useRef<Webcam>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [authResult, setAuthResult] = useState<any | null>(null);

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

  const handleAuthentication = useCallback(async () => {
    setIsLoading(true);
    setStatusMessage('Autenticando... Por favor, aguarde.');
    setAuthResult(null);

    const imageSrcB64 = webcamRef.current?.getScreenshot();
    if (!imageSrcB64) {
      setStatusMessage('Erro: Não foi possível capturar a imagem.');
      setIsLoading(false);
      return;
    }

    const b64Data = imageSrcB64.split(',')[1];
    const imageBlob = b64toBlob(b64Data, 'image/jpeg');

    const formData = new FormData();
    formData.append('file', imageBlob, 'autenticacao.jpg');

    try {
      const response = await fetch(`${API_URL}/autenticar`, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      
      if (!response.ok) {
        setAuthResult({ status: 'falha', mensagem: data.detail || 'Erro no servidor.' });
      } else {
        setAuthResult(data);
        
        // Se autenticação foi bem-sucedida, faz login e redireciona
        if (data.status === 'sucesso') {
          login({
            id: data.id,
            nome: data.nome,
            nivel_acesso: data.nivel_acesso
          });
          
          // Aguarda 2 segundos para o usuário ver a mensagem
          setTimeout(() => {
            // Redireciona baseado no nível de acesso
            if (data.nivel_acesso >= 3) {
              navigate('/nivel3');
            } else if (data.nivel_acesso >= 2) {
              navigate('/nivel2');
            } else {
              navigate('/nivel1');
            }
          }, 2000);
        }
      }
    } catch (error) {
      console.error('Erro na requisição:', error);
      setAuthResult({ status: 'falha', mensagem: 'Erro de conexão com a API.' });
    } finally {
      setIsLoading(false);
      setStatusMessage('');
    }
  }, [webcamRef, login, navigate]);

  const handleCloseOverlay = () => {
    setAuthResult(null);
  };

  return (
    <>
      <StatusOverlay result={authResult} onClose={handleCloseOverlay} />
      <div className="access-panel">
        <h1>SCA-Bio</h1>
        <p>Sistema de Controle de Acesso Biométrico</p>
        <p style={{ fontSize: '0.9em', color: '#a0aec0', marginBottom: '1.5rem' }}>
          Ministério do Meio Ambiente - Cofre de Segurança Máxima
        </p>
        <WebcamCapture ref={webcamRef} />
        <button
          className="btn"
          onClick={handleAuthentication}
          disabled={isLoading}
        >
          {isLoading ? 'PROCESSANDO...' : 'AUTENTICAR ACESSO'}
        </button>
        {statusMessage && (
          <p className={`status-message ${isLoading ? 'loading' : ''}`}>
            {statusMessage}
          </p>
        )}
      </div>
    </>
  );
}