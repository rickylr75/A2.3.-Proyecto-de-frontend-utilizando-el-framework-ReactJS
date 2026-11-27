import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';
import { peliculasService } from '../services/peliculasService';
import { generosService } from '../services/generosService';
import type { Pelicula, Genero } from '../types';

const Header = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  h2 {
    font-size: 1.7rem;
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 6px;
  }

  p {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.95rem;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const StatCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const StatValue = styled.span`
  font-size: 2rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
`;

const StatLabel = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.md};

  h3 {
    font-size: 1.2rem;
    color: ${({ theme }) => theme.colors.text};
  }

  a {
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const RecentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const RecentItem = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: 14px 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
`;

const DEMO_PELICULAS: Pelicula[] = [
    {
        id: 101,
        titulo: 'Dune: Parte Dos',
        director: 'Denis Villeneuve',
        anio: 2024,
        puntuacion: 5,
        resena: 'Espectáculo visual y sonoro absoluto en pantalla grande.',
        fechaVista: '2026-11-10',
        generoId: 1,
    },
    {
        id: 102,
        titulo: 'Parásitos',
        director: 'Bong Joon-ho',
        anio: 2019,
        puntuacion: 5,
        resena: 'Un guion milimétrico que cambia de tono sin que te des cuenta.',
        fechaVista: '2026-11-14',
        generoId: 2,
    },
    {
        id: 103,
        titulo: 'Spider-Man: Cruzando el Multiverso',
        director: 'Joaquim Dos Santos',
        anio: 2023,
        puntuacion: 4,
        resena: 'Cada fotograma parece un cómic pintado a mano.',
        fechaVista: '2026-11-18',
        generoId: 4,
    },
];

export const HomePage: React.FC = () => {
    const { user, token } = useAuth();
    const isDemo = token === 'demo-token-123';

    const [peliculas, setPeliculas] = useState<Pelicula[]>([]);
    const [generos, setGeneros] = useState<Genero[]>([]);

    useEffect(() => {
        const loadSummary = async () => {
            if (!token) return;
            if (isDemo) {
                setPeliculas(DEMO_PELICULAS);
                setGeneros([
                    { id: 1, nombre: 'Ciencia Ficción', descripcion: '' },
                    { id: 2, nombre: 'Thriller', descripcion: '' },
                    { id: 3, nombre: 'Drama', descripcion: '' },
                    { id: 4, nombre: 'Animación', descripcion: '' },
                ]);
                return;
            }

            try {
                const [p, g] = await Promise.all([
                    peliculasService.getAll(token),
                    generosService.getAll(token),
                ]);
                setPeliculas(p);
                setGeneros(g);
            } catch {
                // Silencioso en el resumen inicial
            }
        };

        loadSummary();
    }, [token, isDemo]);

    const mediaPuntuacion =
        peliculas.length > 0
            ? (peliculas.reduce((acc, p) => acc + p.puntuacion, 0) / peliculas.length).toFixed(1)
            : '0.0';

    const favoritas = peliculas.filter((p) => p.puntuacion === 5).length;

    return (
        <div>
            <Header>
                <h2>🏠 Bienvenido de nuevo, {user?.nombre || 'Cinéfilo'}</h2>
                <p>Aquí tienes el resumen de tu actividad cinematográfica en CineBob.</p>
            </Header>

            <StatsGrid>
                <StatCard>
                    <StatValue>{peliculas.length}</StatValue>
                    <StatLabel>Películas registradas</StatLabel>
                </StatCard>
                <StatCard>
                    <StatValue>{mediaPuntuacion} ★</StatValue>
                    <StatLabel>Puntuación media</StatLabel>
                </StatCard>
                <StatCard>
                    <StatValue>{favoritas}</StatValue>
                    <StatLabel>Obras maestras (5★)</StatLabel>
                </StatCard>
                <StatCard>
                    <StatValue>{generos.length}</StatValue>
                    <StatLabel>Géneros catalogados</StatLabel>
                </StatCard>
            </StatsGrid>

            <SectionHeader>
                <h3>🕒 Últimas películas añadidas al diario</h3>
                <Link to="/peliculas">Ver todas →</Link>
            </SectionHeader>

            <RecentList>
                {peliculas.slice(0, 4).map((peli) => (
                    <RecentItem key={peli.id}>
                        <div>
                            <strong style={{ fontSize: '1.05rem' }}>{peli.titulo}</strong>{' '}
                            <span style={{ color: '#9ab', fontSize: '0.85rem' }}>
                                ({peli.anio}) — Dir. {peli.director}
                            </span>
                            <p style={{ color: '#cbd5e1', fontSize: '0.88rem', marginTop: '4px' }}>
                                "{peli.resena}"
                            </p>
                        </div>
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <div style={{ color: '#00e054', fontSize: '1rem' }}>
                                {'★'.repeat(peli.puntuacion)}
                            </div>
                            <span style={{ color: '#9ab', fontSize: '0.78rem' }}>{peli.fechaVista}</span>
                        </div>
                    </RecentItem>
                ))}
            </RecentList>
        </div>
    );
};