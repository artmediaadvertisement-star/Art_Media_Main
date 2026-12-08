import { ConfigProvider } from 'antd';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';

export function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1668B2',
          colorPrimaryHover: '#10518C',
          colorBgLayout: '#F6F8FB',
          colorText: '#0A0A0A',
          colorTextSecondary: '#4B5563',
          colorBorder: '#E5E7EB',
          borderRadius: 10,
          fontFamily: "'Manrope', 'Inter', sans-serif",
        },
      }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<AuthPage />} />
          <Route path="/signup" element={<AuthPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
