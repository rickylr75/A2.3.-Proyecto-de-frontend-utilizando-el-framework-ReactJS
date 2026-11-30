import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import { usePrivateMutation } from '../hooks/usePrivateMutation';
import { peliculasService } from '../services/peliculasService';
import { generosService } from '../services/generosService';
import type { Pelicula, PeliculaInput, Genero } from '../types';

const DEBOUNCE_MS = 400;

const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const Title = styled.h2`
  font-size: 1.6rem;
  color: ${({ theme }) => theme.colors.text};
`;

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
`;

const SearchInput = styled.input`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 9px 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;
  min-width: 210px;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const Select = styled.select`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 9px 12px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 0.9rem;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const PrimaryButton = styled.button`
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  font-weight: 700;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 9px 16px;
  font-size: 0.9rem;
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
  padding: 9px 14px;
  font-size: 0.9rem;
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

const FormCard = styled.div`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
`;

const FormGrid = styled.form`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;

const FullWidth = styled.div`
  grid-column: 1 / -1;
`;

const Label = styled.label`
  display: block;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-weight: 600;
  margin-bottom: 6px;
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
  min-height: 80px;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const StarPicker = styled.div`
  display: flex;
  gap: 6px;
  align-items: center;
  height: 40px;
`;

const StarBtn = styled.button<{ active: boolean }>`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${({ active, theme }) => (active ? theme.colors.primary : theme.colors.border)};
  transition: transform 0.1s;

  &:hover {
    transform: scale(1.15);
  }
`;

const MoviesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg};
`;

const MovieCard = styled.article`
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s, border-color 0.2s;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const CardTop = styled.div`
  display: flex;
  gap: 14px;
  padding: ${({ theme }) => theme.spacing.md};
`;

const Poster = styled.div<{ url?: string }>`
  width: 82px;
  height: 122px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  background-color: ${({ theme }) => theme.colors.background};
  background-image: ${({ url }) => (url ? `url(${url})` : 'none')};
  background-size: cover;
  background-position: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const MovieInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
`;

const MovieTitle = styled.h3`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.25;

  span {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-weight: 400;
    font-size: 0.9rem;
  }
`;

const MetaText = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const GenreBadge = styled.span`
  align-self: flex-start;
  background-color: ${({ theme }) => theme.colors.primary}22;
  color: ${({ theme }) => theme.colors.primary};
  font-size: 0.75rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  margin-top: 2px;
`;

const StarsDisplay = styled.div`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1rem;
  letter-spacing: 2px;
  margin-top: 4px;
`;

const ReviewBox = styled.p`
  padding: 0 ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.md};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.45;
  flex: 1;
  font-style: italic;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.background};
`;

const DateTag = styled.span`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const SmallButton = styled.button<{ variant?: 'danger' }>`
  background: transparent;
  border: 1px solid
    ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.border)};
  color: ${({ theme, variant }) =>
        variant === 'danger' ? theme.colors.error : theme.colors.textSecondary};
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 0.78rem;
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

const ErrorBanner = styled.div`
  background-color: ${({ theme }) => theme.colors.error}22;
  border: 1px solid ${({ theme }) => theme.colors.error};
  color: ${({ theme }) => theme.colors.error};
  padding: 12px 14px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  margin-bottom: ${({ theme }) => theme.spacing.md};
  font-size: 0.9rem;
`;

const DEMO_GENEROS: Genero[] = [
    { id: 1, nombre: 'Ciencia Ficción', descripcion: 'Futuros distópicos y espacio.' },
    { id: 2, nombre: 'Thriller', descripcion: 'Suspense y misterio.' },
    { id: 3, nombre: 'Drama', descripcion: 'Historias emocionales.' },
    { id: 4, nombre: 'Animación', descripcion: 'Obras animadas.' },
];

const DEMO_PELICULAS: Pelicula[] = [
    {
        id: 101,
        titulo: 'Dune: Parte Dos',
        director: 'Denis Villeneuve',
        anio: 2024,
        puntuacion: 5,
        resena: 'Espectáculo visual y sonoro absoluto en pantalla grande. El diseño de sonido de Arrakis es hipnótico.',
        fechaVista: '2026-11-10',
        posterUrl: 'https://image.tmdb.org/t/p/w500/8b8R8l88Qje9dn9OE8PY05Nxl1X.jpg',
        generoId: 1,
    },
    {
        id: 102,
        titulo: 'Parásitos',
        director: 'Bong Joon-ho',
        anio: 2019,
        puntuacion: 5,
        resena: 'Un guion milimétrico que cambia de tono sin que te des cuenta hasta un tercer acto inolvidable.',
        fechaVista: '2026-11-14',
        posterUrl: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
        generoId: 2,
    },
    {
        id: 103,
        titulo: 'Spider-Man: Cruzando el Multiverso',
        director: 'Joaquim Dos Santos',
        anio: 2023,
        puntuacion: 4,
        resena: 'Cada fotograma parece un cómic pintado a mano. Ritmo frenético y una banda sonora brutal.',
        fechaVista: '2026-11-18',
        posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
        generoId: 4,
    },
];

function filtrarPeliculasDemo(lista: Pelicula[], termino: string, genero: string): Pelicula[] {
    const q = termino.trim().toLowerCase();
    return lista.filter((p) => {
        const coincideGenero = genero === 'todos' || String(p.generoId) === genero;
        const coincideTexto =
            !q ||
            p.titulo.toLowerCase().includes(q) ||
            p.director.toLowerCase().includes(q);
        return coincideGenero && coincideTexto;
    });
}

export const PeliculasPage: React.FC = () => {
    const { token } = useAuth();
    const isDemo = token === 'demo-token-123';

    const [busquedaInput, setBusquedaInput] = useState<string>('');
    const [terminoBusqueda, setTerminoBusqueda] = useState<string>('');
    const [filtroGenero, setFiltroGenero] = useState<string>('todos');
    const [totalPeliculas, setTotalPeliculas] = useState<number>(0);

    const [avisoPoster, setAvisoPoster] = useState('');
    const [buscandoPoster, setBuscandoPoster] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | number | null>(null);

    const [titulo, setTitulo] = useState('');
    const [director, setDirector] = useState('');
    const [anio, setAnio] = useState<number>(new Date().getFullYear());
    const [puntuacion, setPuntuacion] = useState<number>(4);
    const [resena, setResena] = useState('');
    const [fechaVista, setFechaVista] = useState<string>(new Date().toISOString().split('T')[0]);
    const [posterUrl, setPosterUrl] = useState('');
    const [generoId, setGeneroId] = useState<string | number>('');

    const { data: generos } = useGet<Genero[]>(
        (authToken) => generosService.getAll(authToken),
        [],
        {
            enabled: Boolean(token),
            initialData: [],
            demoData: DEMO_GENEROS,
        }
    );

    useEffect(() => {
        if (generos.length > 0) {
            setGeneroId((prev) => prev || generos[0].id);
        }
    }, [generos]);

    useEffect(() => {
        const timer = window.setTimeout(() => {
            setTerminoBusqueda(busquedaInput);
        }, DEBOUNCE_MS);

        return () => window.clearTimeout(timer);
    }, [busquedaInput]);

    const buscarLimpio = terminoBusqueda.trim();
    const sinFiltrosActivos = !buscarLimpio && filtroGenero === 'todos';

    const {
        data: peliculas,
        setData: setPeliculas,
        loading,
        error: loadError,
    } = useGet<Pelicula[]>(
        (authToken, signal) =>
            peliculasService.getAll(
                authToken,
                { buscar: buscarLimpio || undefined, generoId: filtroGenero },
                signal
            ),
        [buscarLimpio, filtroGenero],
        {
            enabled: Boolean(token),
            initialData: [],
            demoData: filtrarPeliculasDemo(DEMO_PELICULAS, terminoBusqueda, filtroGenero),
        }
    );

    useEffect(() => {
        if (isDemo) {
            setTotalPeliculas(DEMO_PELICULAS.length);
            return;
        }
        if (sinFiltrosActivos && !loading) {
            setTotalPeliculas(peliculas.length);
        }
    }, [isDemo, sinFiltrosActivos, loading, peliculas.length]);

    const saveMutation = usePrivateMutation<PeliculaInput, Pelicula>();
    const deleteMutation = usePrivateMutation<string | number, void>();

    const resetForm = () => {
        setEditingId(null);
        setTitulo('');
        setDirector('');
        setAnio(new Date().getFullYear());
        setPuntuacion(4);
        setResena('');
        setFechaVista(new Date().toISOString().split('T')[0]);
        setPosterUrl('');
        if (generos.length > 0) setGeneroId(generos[0].id);
        setAvisoPoster('');
        setShowForm(false);
    };

    const handleEdit = (peli: Pelicula) => {
        setEditingId(peli.id);
        setTitulo(peli.titulo);
        setDirector(peli.director);
        setAnio(peli.anio);
        setPuntuacion(peli.puntuacion);
        setResena(peli.resena);
        setFechaVista(peli.fechaVista);
        setPosterUrl(peli.posterUrl || '');
        setGeneroId(peli.generoId);
        setAvisoPoster('');
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleAutocompletar = async () => {
        if (!titulo.trim()) return;
        setBuscandoPoster(true);
        setAvisoPoster('');
        try {
            const esUrl = `https://es.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
                titulo.trim() + ' película'
            )}&gsrlimit=3&prop=langlinks|pageimages&lllang=en&piprop=thumbnail&pithumbsize=500&pilicense=any&format=json&origin=*`;

            const resEs = await fetch(esUrl);
            const dataEs = await resEs.json();
            const pagesEs = dataEs?.query?.pages
                ? (Object.values(dataEs.query.pages) as {
                    index?: number;
                    langlinks?: { '*': string }[];
                    thumbnail?: { source?: string };
                }[]).sort((a, b) => (a.index ?? 99) - (b.index ?? 99))
                : [];

            const pageConIngles = pagesEs.find((p) => p.langlinks && p.langlinks.length > 0);
            const tituloIngles = pageConIngles?.langlinks?.[0]?.['*'];

            if (tituloIngles) {
                const enUrl = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(
                    tituloIngles
                )}&prop=pageimages&piprop=thumbnail&pithumbsize=500&pilicense=any&format=json&origin=*`;

                const resEn = await fetch(enUrl);
                const dataEn = await resEn.json();
                const pagesEn = dataEn?.query?.pages;
                const pageEn = pagesEn
                    ? (Object.values(pagesEn)[0] as { thumbnail?: { source?: string } })
                    : null;

                if (pageEn?.thumbnail?.source) {
                    setPosterUrl(pageEn.thumbnail.source);
                    return;
                }
            }

            const pageConImgEs = pagesEs.find((p) => p.thumbnail?.source);
            if (pageConImgEs?.thumbnail?.source) {
                setPosterUrl(pageConImgEs.thumbnail.source);
            } else {
                setAvisoPoster('No se encontró póster automático para ese título; puedes pegar una URL manualmente.');
            }
        } catch {
            setAvisoPoster('Error de red al buscar la imagen.');
        } finally {
            setBuscandoPoster(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!titulo.trim() || saveMutation.loading) return;

        const payload: PeliculaInput = {
            titulo: titulo.trim(),
            director: director.trim(),
            anio: Number(anio),
            puntuacion,
            resena: resena.trim(),
            fechaVista,
            posterUrl: posterUrl.trim() || undefined,
            generoId: isNaN(Number(generoId)) ? generoId : Number(generoId),
        };

        if (editingId !== null) {
            const currentId = editingId;
            const updated = await saveMutation.mutate(
                (authToken, data) => peliculasService.update(currentId, data, authToken),
                payload,
                (data) => {
                    const existing = peliculas.find((p) => p.id === currentId);
                    return { id: currentId, ...existing, ...data };
                }
            );

            if (updated) {
                setPeliculas((prev) => prev.map((p) => (p.id === currentId ? updated : p)));
                resetForm();
            }
            return;
        }

        const created = await saveMutation.mutate(
            (authToken, data) => peliculasService.create(data, authToken),
            payload,
            (data) => ({ id: Date.now(), ...data })
        );

        if (created) {
            setPeliculas((prev) => [created, ...prev]);
            setTotalPeliculas((prev) => prev + 1);
            resetForm();
        }
    };

    const handleDelete = async (id: string | number) => {
        if (deleteMutation.loading) return;
        if (!window.confirm('¿Eliminar esta película de tu diario?')) return;

        const deleted = await deleteMutation.mutate(
            (authToken, targetId) => peliculasService.delete(targetId, authToken),
            id,
            () => undefined
        );

        if (deleted !== undefined) {
            setPeliculas((prev) => prev.filter((p) => p.id !== id));
            setTotalPeliculas((prev) => Math.max(0, prev - 1));
        }
    };

    const getGeneroNombre = (peli: Pelicula) => {
        if (peli.genero?.nombre) return peli.genero.nombre;
        const found = generos.find((g) => String(g.id) === String(peli.generoId));
        return found ? found.nombre : 'Sin género';
    };

    const hayFiltroActivo =
        busquedaInput.trim().length > 0 ||
        terminoBusqueda.trim().length > 0 ||
        filtroGenero !== 'todos';

    const errorMessage = loadError || saveMutation.error || deleteMutation.error;
    const isBusy = saveMutation.loading || deleteMutation.loading;

    return (
        <div>
            <TopBar>
                <Title>Mis Películas</Title>
                <Controls>
                    <SearchInput
                        type="search"
                        value={busquedaInput}
                        onChange={(e) => setBusquedaInput(e.target.value)}
                        placeholder="Buscar por título o director..."
                        aria-label="Buscar películas"
                    />

                    <Select
                        value={filtroGenero}
                        onChange={(e) => setFiltroGenero(e.target.value)}
                        aria-label="Filtrar por género"
                    >
                        <option value="todos">Todos los géneros</option>
                        {generos.map((g) => (
                            <option key={g.id} value={String(g.id)}>
                                {g.nombre}
                            </option>
                        ))}
                    </Select>

                    <PrimaryButton
                        type="button"
                        onClick={() => {
                            if (showForm) resetForm();
                            else setShowForm(true);
                        }}
                    >
                        {showForm ? 'Cerrar formulario' : '+ Registrar película'}
                    </PrimaryButton>
                </Controls>
            </TopBar>

            <SummaryBar>
                <span>
                    Mostrando {peliculas.length} de {Math.max(totalPeliculas, peliculas.length)} películas
                </span>
                {hayFiltroActivo && (
                    <SecondaryButton
                        type="button"
                        onClick={() => {
                            setBusquedaInput('');
                            setTerminoBusqueda('');
                            setFiltroGenero('todos');
                        }}
                    >
                        Limpiar filtros
                    </SecondaryButton>
                )}
            </SummaryBar>

            {errorMessage && <ErrorBanner>{errorMessage}</ErrorBanner>}

            {showForm && (
                <FormCard>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.15rem' }}>
                        {editingId !== null ? 'Editar entrada del diario' : 'Registrar película vista'}
                    </h3>
                    <FormGrid onSubmit={handleSubmit}>
                        <div>
                            <Label>Título</Label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <Input
                                    type="text"
                                    placeholder="Ej. Interstellar"
                                    value={titulo}
                                    onChange={(e) => setTitulo(e.target.value)}
                                    required
                                />
                                <SecondaryButton
                                    type="button"
                                    onClick={handleAutocompletar}
                                    disabled={buscandoPoster || !titulo.trim()}
                                    title="Rellenar póster automáticamente"
                                    style={{ whiteSpace: 'nowrap' }}
                                >
                                    {buscandoPoster ? 'Buscando...' : 'Auto'}
                                </SecondaryButton>
                            </div>
                            {avisoPoster && (
                                <MetaText style={{ marginTop: '6px' }}>{avisoPoster}</MetaText>
                            )}
                        </div>

                        <div>
                            <Label>Director/a</Label>
                            <Input
                                type="text"
                                placeholder="Ej. Denis Villeneuve"
                                value={director}
                                onChange={(e) => setDirector(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <Label>Año de estreno</Label>
                            <Input
                                type="number"
                                min="1888"
                                max="2030"
                                value={anio}
                                onChange={(e) => setAnio(Number(e.target.value))}
                                required
                            />
                        </div>

                        <div>
                            <Label>Género</Label>
                            <Select
                                style={{ width: '100%', padding: '10px 12px' }}
                                value={generoId}
                                onChange={(e) => setGeneroId(e.target.value)}
                                required
                            >
                                {generos.map((g) => (
                                    <option key={g.id} value={g.id}>
                                        {g.nombre}
                                    </option>
                                ))}
                            </Select>
                        </div>

                        <div>
                            <Label>Fecha vista</Label>
                            <Input
                                type="date"
                                value={fechaVista}
                                onChange={(e) => setFechaVista(e.target.value)}
                                required
                            />
                        </div>

                        <div>
                            <Label>Puntuación ({puntuacion}/5)</Label>
                            <StarPicker>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <StarBtn
                                        key={star}
                                        type="button"
                                        active={star <= puntuacion}
                                        onClick={() => setPuntuacion(star)}
                                    >
                                        ★
                                    </StarBtn>
                                ))}
                            </StarPicker>
                        </div>

                        <FullWidth>
                            <Label>URL del póster (opcional)</Label>
                            <Input
                                type="url"
                                placeholder="https://..."
                                value={posterUrl}
                                onChange={(e) => setPosterUrl(e.target.value)}
                            />
                        </FullWidth>

                        <FullWidth>
                            <Label>Tu reseña o crítica</Label>
                            <TextArea
                                placeholder="¿Qué te ha parecido la película?"
                                value={resena}
                                onChange={(e) => setResena(e.target.value)}
                                required
                            />
                        </FullWidth>

                        <FullWidth style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                            <SecondaryButton type="button" onClick={resetForm} disabled={saveMutation.loading}>
                                Cancelar
                            </SecondaryButton>
                            <PrimaryButton type="submit" disabled={saveMutation.loading}>
                                {saveMutation.loading
                                    ? 'Guardando...'
                                    : editingId !== null
                                        ? 'Guardar cambios'
                                        : 'Guardar en mi diario'}
                            </PrimaryButton>
                        </FullWidth>
                    </FormGrid>
                </FormCard>
            )}

            {loading ? (
                <p>Cargando tu diario de películas...</p>
            ) : peliculas.length === 0 ? (
                <FormCard>
                    <p>
                        {hayFiltroActivo
                            ? 'No hay películas que coincidan con la búsqueda o el filtro seleccionado.'
                            : 'Todavía no tienes películas registradas. Pulsa "+ Registrar película" para añadir la primera.'}
                    </p>
                </FormCard>
            ) : (
                <MoviesGrid>
                    {peliculas.map((peli) => (
                        <MovieCard key={peli.id}>
                            <CardTop>
                                <Poster url={peli.posterUrl}>
                                    {!peli.posterUrl && '🎬'}
                                </Poster>
                                <MovieInfo>
                                    <MovieTitle>
                                        {peli.titulo} <span>({peli.anio})</span>
                                    </MovieTitle>
                                    <MetaText>Dir. {peli.director}</MetaText>
                                    <GenreBadge>{getGeneroNombre(peli)}</GenreBadge>
                                    <StarsDisplay>
                                        {'★'.repeat(peli.puntuacion)}
                                        <span style={{ opacity: 0.35 }}>{'★'.repeat(5 - peli.puntuacion)}</span>
                                    </StarsDisplay>
                                </MovieInfo>
                            </CardTop>

                            <ReviewBox>"{peli.resena}"</ReviewBox>

                            <CardFooter>
                                <DateTag>Vista el {peli.fechaVista}</DateTag>
                                <div style={{ display: 'flex', gap: '6px' }}>
                                    <SmallButton
                                        type="button"
                                        onClick={() => handleEdit(peli)}
                                        disabled={isBusy}
                                    >
                                        Editar
                                    </SmallButton>
                                    <SmallButton
                                        type="button"
                                        variant="danger"
                                        onClick={() => handleDelete(peli.id)}
                                        disabled={isBusy}
                                    >
                                        {deleteMutation.loading ? 'Borrando...' : 'Borrar'}
                                    </SmallButton>
                                </div>
                            </CardFooter>
                        </MovieCard>
                    ))}
                </MoviesGrid>
            )}
        </div>
    );
};