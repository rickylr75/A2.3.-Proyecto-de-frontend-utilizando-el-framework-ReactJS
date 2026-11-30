import React from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';

const Wrapper = styled.section`
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 12px;
  padding: ${({ theme }) => theme.spacing.xl};
`;

const Code = styled.p`
  font-size: 3rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
`;

const Title = styled.h1`
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Description = styled.p`
  color: ${({ theme }) => theme.colors.textSecondary};
  max-width: 420px;
`;

const HomeLink = styled(Link)`
  margin-top: 8px;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  font-weight: 700;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
`;

export const NotFoundPage: React.FC = () => {
    return (
        <Wrapper>
            <Code>404</Code>
            <Title>Página no encontrada</Title>
            <Description>
                La ruta que has solicitado no existe en CineBob o ya no está disponible.
            </Description>
            <HomeLink to="/">Volver al inicio</HomeLink>
        </Wrapper>
    );
};