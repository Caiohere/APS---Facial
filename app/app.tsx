import { Outlet } from 'react-router-dom';

// Este é o componente de layout
export default function App() {
  return (
    <div className="app-container">
      {/* O <Outlet /> renderiza a rota filha (AuthPage ou AdminPage) */}
      <Outlet />
    </div>
  );
}