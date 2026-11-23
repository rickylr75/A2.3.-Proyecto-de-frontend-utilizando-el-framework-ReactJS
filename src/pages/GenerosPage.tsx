import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';
import { generosService } from '../services/generosService';
import type { Genero, GeneroInput } from '../types';

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Title = styled.h2`
  font-size: 1.6rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: ${({ theme }) => theme.spacing.xl};
  align-items: start;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Label = styled.label`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
  margin-bottom: 4px;
  display: block;
`;

const Input = styled.input`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 10px 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  background-color: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 10px 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.95rem;
  min-height: 90px;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 6px;
`;

const PrimaryButton = styled.button`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.primary};
  color: #14181c;
  font-weight: 700;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 10px 16px;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const SecondaryButton = styled.button`
  background-color: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 10px 14px;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const GeneroList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: ${({ theme }) => theme.spacing.md};
`;

const GeneroItem = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  padding: ${({ theme }) => theme.spacing.md};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const GeneroTitle = styled.h3`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 6px;
`;

const GeneroDesc = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.4;
`;

const CardActions = styled.div`
  display: flex;
  gap: 8px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding-top: 10px;
`;

const SmallButton = styled.button<{ variant?: 'danger' }>`
  background: transparent;
  border: 1px solid ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.border)};
  color: ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.textSecondary)};
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 0.8rem;
  cursor: pointer;

  &:hover {
    background-color: ${({ variant }) =>
        variant === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255, 255, 255, 0.05)'};
    color: ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.text)};
  }
`;

const DEMO_GENEROS: Genero[] = [
    { id: 1, nombre: 'Ciencia Ficción', descripcion: 'Futuros distópicos, viajes espaciales y tecnología avanzada.' },
    { id: 2, nombre: 'Thriller', descripcion: 'Suspense psicológico, misterio y giros de guion inesperados.' },
    { id: 3, nombre: 'Drama', descripcion: 'Historias centradas en el desarrollo emocional de los personajes.' },
    { id: 4, nombre: 'Animación', descripcion: 'Obras animadas en 2D, 3D o stop-motion para todo tipo de público.' },
];

export const GenerosPage: React.FC = () => {
    const { token } = useAuth();
    const isDemo = token === 'demo-token-123';

    const [generos, setGeneros] = useState<Genero[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Estado del formulario (Crear / Editar)
    const [editingId, setEditingId] = useState<string | number | null>(null);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');

    useEffect(() => {
        const fetchGeneros = async () => {
            if (!token) return;
            setLoading(true);
            setError('');

            if (isDemo) {
                setGeneros(DEMO_GENEROS);
                setLoading(false);
                return;
            }

            try {
                const data = await generosService.getAll(token);
                setGeneros(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar los géneros');
            } finally {
                setLoading(false);
            }
        };

        fetchGeneros();
    }, [token, isDemo]);

    const resetForm = () => {
        setEditingId(null);
        setNombre('');
        setDescripcion('');
    };

    const handleEditClick = (genero: Genero) => {
        setEditingId(genero.id);
        setNombre(genero.nombre);
        setDescripcion(genero.descripcion);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token || !nombre.trim()) return;
        setError('');

        const payload: GeneroInput = {
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
        };

        if (isDemo) {
            if (editingId !== null) {
                setGeneros((prev) =>
                    prev.map((g) => (g.id === editingId ? { ...g, ...payload } : g))
                );
            } else {
                const newGenero: Genero = { id: Date.now(), ...payload };
                setGeneros((prev) => [...prev, newGenero]);
            }
            resetForm();
            return;
        }

        try {
            if (editingId !== null) {
                const updated = await generosService.update(editingId, payload, token);
                setGeneros((prev) => prev.map((g) => (g.id === editingId ? updated : g)));
            } else {
                const created = await generosService.create(payload, token);
                setGeneros((prev) => [...prev, created]);
            }
            resetForm();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'No se pudo guardar el género');
        }
    };

    const handleDelete = async (id: string | number) => {
        if (!token) return;
        if (!window.confirm('¿Seguro que quieres eliminar este género?')) return;

        if (isDemo) {
            setGeneros((prev) => prev.filter((g) => g.id !== id));
            if (editingId === id) resetForm();
            return;
        }

        try {
            await generosService.delete(id, token);
            setGeneros((prev) => prev.filter((g) => g.id !== id));
            if (editingId === id) resetForm();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al eliminar el género');
        }
    };

    return (
        <div>
            <Header>
                <Title>🏷️ Gestión de Géneros</Title>
                {isDemo && (
                    <span style={{ fontSize: '0.8rem', color: '#ff8000', border: '1px solid #ff8000', padding: '4px 10px', borderRadius: '4px' }}>
                        Modo vista previa activo
                    </span>
                )}
            </Header>

            {error && (
                <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', padding: '12px', borderRadius: '6px', marginBottom: '16px' }}>
                    {error}
                </div>
            )}

            <Grid>
                {/* Columna izquierda: Formulario Crear / Editar */}
                <Card>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>
                        {editingId !== null ? '✏️ Editar Género' : '➕ Nuevo Género'}
                    </h3>
                    <Form onSubmit={handleSubmit}>
                        <div>
                            <Label htmlFor="nombre">Nombre del género</Label>
                            <Input
                                id="nombre"
                                type="text"
                                placeholder="Ej. Terror, Comedia, Noir..."
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <Label htmlFor="descripcion">Descripción</Label>
                            <TextArea
                                id="descripcion"
                                placeholder="Breve descripción de qué tipo de películas engloba..."
                                value={descripcion}
                                onChange={(e) => setDescripcion(e.target.value)}
                                required
                            />
                        </div>

                        <ButtonGroup>
                            <PrimaryButton type="submit">
                                {editingId !== null ? 'Guardar cambios' : 'Crear género'}
                            </PrimaryButton>
                            {editingId !== null && (
                                <SecondaryButton type="button" onClick={resetForm}>
                                    Cancelar
                                </SecondaryButton>
                            )}
                        </ButtonGroup>
                    </Form>
                </Card>

                {/* Columna derecha: Listado de Géneros */}
                <div>
                    {loading ? (
                        <p style={{ color: '#9ab' }}>Cargando géneros...</p>
                    ) : generos.length === 0 ? (
                        <Card>
                            <p style={{ color: '#9ab' }}>No hay géneros registrados todavía. Crea el primero desde el formulario.</p>
                        </Card>
                    ) : (
                        <GeneroList>
                            {generos.map((genero) => (
                                <GeneroItem key={genero.id}>
                                    <div>
                                        <GeneroTitle>{genero.nombre}</GeneroTitle>
                                        <GeneroDesc>{genero.descripcion}</GeneroDesc>
                                    </div>
                                    <CardActions>
                                        <SmallButton type="button" onClick={() => handleEditClick(genero)}>
                                            Editar
                                        </SmallButton>
                                        <SmallButton type="button" variant="danger" onClick={() => handleDelete(genero.id)}>
                                            Eliminar
                                        </SmallButton>
                                    </CardActions>
                                </GeneroItem>
                            ))}
                        </GeneroList>
                    )}
                </div>
            </Grid>
        </div>
    );
};