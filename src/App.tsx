import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@emotion/react';
import { theme } from './styles/theme';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout';
import { LoginPage } from './pages/LoginPage';
import { GenerosPage } from './pages/GenerosPage';
import { PeliculasPage } from './pages/PeliculasPage';

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<div><h2>🏠 Diario Reciente</h2><p style={{ color: '#9ab', marginTop: '8px' }}>Bienvenido a tu registro cinematográfico.</p></div>} />
              <Route path="peliculas" element={<PeliculasPage />} />
              <Route path="perfil" element={<div><h2>👤 Mi Perfil</h2><p style={{ color: '#9ab', marginTop: '8px' }}>Datos del usuario autenticado.</p></div>} />
              <Route path="generos" element={<GenerosPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;