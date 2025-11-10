import React, { forwardRef } from 'react';
import Webcam from 'react-webcam';

const videoConstraints = {
  facingMode: 'user',
  width: 640,
  height: 480,
};

const WebcamCapture = forwardRef<Webcam>((props, ref) => {
  console.log('WebcamCapture renderizou');

  return (
    <div className="webcam-container">
      <Webcam
        audio={false}
        ref={ref}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        mirrored={true}
        onUserMedia={(stream) => {
          console.log('Webcam carregou com sucesso!', stream);
        }}
        onUserMediaError={(err) => {
          console.error('Erro na webcam:', err);
        }}
        {...props}
      />
    </div>
  );
});

WebcamCapture.displayName = 'WebcamCapture';

export default WebcamCapture;