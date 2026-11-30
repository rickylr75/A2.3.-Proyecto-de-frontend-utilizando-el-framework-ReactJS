import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export function PerfilPage() {
    const { user, token, logout } = useAuth();
    const navigate = useNavigate();

    const esDemo = token === 'demo-token-123';
    const inicial = user?.nombre ? user.nombre.charAt(0).toUpperCase() : 'U';

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    return (
        <div>
            <div className="cb-cabecera">
                <div>
                    <h2>Perfil</h2>
                    <p className="cb-subtitulo">Datos de la cuenta en CineBob</p>
                </div>
            </div>

            <div className="cb-panel" style={{ maxWidth: '520px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '18px' }}>
                    <div
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: 'var(--ambar-suave)',
                            border: '1px solid var(--linea-fuerte)',
                            color: 'var(--ambar)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontWeight: 700,
                            fontSize: '1.2rem',
                            flexShrink: 0,
                        }}
                    >
                        {inicial}
                    </div>
                    <div>
                        <div style={{ fontWeight: 600 }}>{user?.nombre || 'Usuario'}</div>
                        <div className="cb-ficha-meta">{user?.email || 'correo@ejemplo.com'}</div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                        <span className="cb-ficha-meta">ID</span>
                        <span>{user?.id || '-'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                        <span className="cb-ficha-meta">Sesión</span>
                        <span>{esDemo ? 'Prueba local' : 'JWT'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                        <span className="cb-ficha-meta">Estado</span>
                        <span>{token ? 'Activa' : 'Sin sesión'}</span>
                    </div>
                </div>

                <div style={{ marginTop: '20px' }}>
                    <button type="button" className="cb-btn cb-btn-peligro" onClick={handleLogout}>
                        Cerrar sesión
                    </button>
                </div>
            </div>
        </div>
    );
}