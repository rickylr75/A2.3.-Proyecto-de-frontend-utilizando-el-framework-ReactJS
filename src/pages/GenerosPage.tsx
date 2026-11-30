import React, { useMemo, useState } from 'react';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import { usePrivateMutation } from '../hooks/usePrivateMutation';
import { generosService } from '../services/generosService';
import type { Genero, GeneroInput } from '../types';

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Title = styled.h2`
  font-size: 1.6rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
`;

const SearchInput = styled.input`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 8px 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  min-width: 210px;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const SummaryBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const DemoBadge = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid ${({ theme }) => theme.colors.primary};
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
`;

const ErrorBanner = styled.div`
  background-color: ${({ theme }) => theme.colors.error}22;
  border: 1px solid ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.error};
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 0.9rem;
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
  color: ${({ theme }) => theme.colors.background};
  font-weight: 700;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 10px 16px;
  cursor: pointer;

  &:hover:not(:disabled) {
    opacity: 0.92;
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const SecondaryButton = styled.button`
  background-color: transparent;
  color: ${({ theme }) => theme.colors.textSecondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 8px 14px;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.textSecondary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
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
  border: 1px solid
    ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.border)};
  color: ${({ theme, variant }) =>
        variant === 'danger' ? theme.colors.error : theme.colors.textSecondary};
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 0.8rem;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: ${({ theme, variant }) =>
        variant === 'danger' ? `${theme.colors.error}20` : `${theme.colors.border}55`};
    color: ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.text)};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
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

    const {
        data: generos,
        setData: setGeneros,
        loading,
        error: loadError,
    } = useGet<Genero[]>(
        (authToken) => generosService.getAll(authToken),
        [],
        {
            enabled: Boolean(token),
            initialData: [],
            demoData: DEMO_GENEROS,
        }
    );

    const saveMutation = usePrivateMutation<GeneroInput, Genero>();
    const deleteMutation = usePrivateMutation<string | number, void>();

    const [busqueda, setBusqueda] = useState('');
    const [editingId, setEditingId] = useState<string | number | null>(null);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');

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
        if (!nombre.trim() || saveMutation.loading) return;

        const payload: GeneroInput = {
            nombre: nombre.trim(),
            descripcion: descripcion.trim(),
        };

        if (editingId !== null) {
            const currentId = editingId;
            const updated = await saveMutation.mutate(
                (authToken, data) => generosService.update(currentId, data, authToken),
                payload,
                (data) => {
                    const existing = generos.find((g) => g.id === currentId);
                    return { id: currentId, ...existing, ...data };
                }
            );

            if (updated) {
                setGeneros((prev) => prev.map((g) => (g.id === currentId ? updated : g)));
                resetForm();
            }
            return;
        }

        const created = await saveMutation.mutate(
            (authToken, data) => generosService.create(data, authToken),
            payload,
            (data) => ({ id: Date.now(), ...data })
        );

        if (created) {
            setGeneros((prev) => [...prev, created]);
            resetForm();
        }
    };

    const handleDelete = async (id: string | number) => {
        if (deleteMutation.loading) return;
        if (!window.confirm('¿Seguro que quieres eliminar este género?')) return;

        const deleted = await deleteMutation.mutate(
            (authToken, targetId) => generosService.delete(targetId, authToken),
            id,
            () => undefined
        );

        if (deleted !== undefined) {
            setGeneros((prev) => prev.filter((g) => g.id !== id));
            if (editingId === id) resetForm();
        }
    };

    const generosFiltrados = useMemo(() => {
        const q = busqueda.trim().toLowerCase();
        if (!q) return generos;
        return generos.filter(
            (g) =>
                g.nombre.toLowerCase().includes(q) ||
                g.descripcion.toLowerCase().includes(q)
        );
    }, [generos, busqueda]);

    const errorMessage = loadError || saveMutation.error || deleteMutation.error;
    const isBusy = saveMutation.loading || deleteMutation.loading;

    return (
        <div>
            <Header>
                <Title>Gestión de Géneros</Title>
                <Controls>
                    <SearchInput
                        type="search"
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        placeholder="Filtrar géneros..."
                        aria-label="Filtrar géneros"
                    />
                    {isDemo && <DemoBadge>Modo vista previa activo</DemoBadge>}
                </Controls>
            </Header>

            <SummaryBar>
                <span>
                    Mostrando {generosFiltrados.length} de {generos.length} géneros
                </span>
                {busqueda.trim() && (
                    <SecondaryButton type="button" onClick={() => setBusqueda('')}>
                        Limpiar filtro
                    </SecondaryButton>
                )}
            </SummaryBar>

            {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

            <Grid>
                <Card>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.1rem' }}>
                        {editingId !== null ? 'Editar Género' : 'Nuevo Género'}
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
                            <PrimaryButton type="submit" disabled={saveMutation.loading}>
                                {saveMutation.loading
                                    ? 'Guardando...'
                                    : editingId !== null
                                        ? 'Guardar cambios'
                                        : 'Crear género'}
                            </PrimaryButton>
                            {editingId !== null && (
                                <SecondaryButton
                                    type="button"
                                    onClick={resetForm}
                                    disabled={saveMutation.loading}
                                >
                                    Cancelar
                                </SecondaryButton>
                            )}
                        </ButtonGroup>
                    </Form>
                </Card>

                <div>
                    {loading ? (
                        <p>Cargando géneros...</p>
                    ) : generos.length === 0 ? (
                        <Card>
                            <p>No hay géneros registrados todavía. Crea el primero desde el formulario.</p>
                        </Card>
                    ) : generosFiltrados.length === 0 ? (
                        <Card>
                            <p>Ningún género coincide con "{busqueda.trim()}".</p>
                        </Card>
                    ) : (
                        <GeneroList>
                            {generosFiltrados.map((genero) => (
                                <GeneroItem key={genero.id}>
                                    <div>
                                        <GeneroTitle>{genero.nombre}</GeneroTitle>
                                        <GeneroDesc>{genero.descripcion}</GeneroDesc>
                                    </div>
                                    <CardActions>
                                        <SmallButton
                                            type="button"
                                            onClick={() => handleEditClick(genero)}
                                            disabled={isBusy}
                                        >
                                            Editar
                                        </SmallButton>
                                        <SmallButton
                                            type="button"
                                            variant="danger"
                                            onClick={() => handleDelete(genero.id)}
                                            disabled={isBusy}
                                        >
                                            {deleteMutation.loading ? 'Eliminando...' : 'Eliminar'}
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