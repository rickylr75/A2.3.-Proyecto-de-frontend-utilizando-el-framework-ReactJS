import React from 'react';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';

const Card = styled.div`
  max-width: 560px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
`;

const Avatar = styled.div`
  width: 68px;
  height: 68px;
  border-radius: 50%;
  background-color: rgba(0, 224, 84, 0.15);
  border: 2px solid ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  font-weight: 800;
  margin-bottom: 16px;
`;

const Field = styled.div`
  padding: 12px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;

  span:first-of-type {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const LogoutButton = styled.button`
  margin-top: 24px;
  background-color: rgba(239, 68, 68, 0.12);
  border: 1px solid ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.error};
  padding: 10px 18px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background-color: ${({ theme }) => theme.colors.error};
    color: #fff;
  }
`;

export const PerfilPage: React.FC = () => {
    const { user, token, logout } = useAuth();
    const isDemo = token === 'demo-token-123';
    const inicial = user?.nombre ? user.nombre.charAt(0).toUpperCase() : 'R';

    return (
        <div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>👤 Mi Perfil</h2>
            <Card>
                <Avatar>{inicial}</Avatar>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '4px' }}>{user?.nombre || 'Ricky Cinéfilo'}</h3>
                <p style={{ color: '#9ab', fontSize: '0.9rem', marginBottom: '20px' }}>
                    Miembro activo de CineBob
                </p>

                <Field>
                    <span>Correo electrónico</span>
                    <strong>{user?.email || 'ricky@cinebob.app'}</strong>
                </Field>
                <Field>
                    <span>ID de usuario</span>
                    <strong>#{user?.id || '1'}</strong>
                </Field>
                <Field>
                    <span>Estado de sesión</span>
                    <strong style={{ color: isDemo ? '#ff8000' : '#00e054' }}>
                        {isDemo ? 'Modo Vista Previa (Local)' : 'Conectado a API REST (JWT)'}
                    </strong>
                </Field>

                <LogoutButton onClick={logout}>Cerrar sesión</LogoutButton>
            </Card>
        </div>
    );
};