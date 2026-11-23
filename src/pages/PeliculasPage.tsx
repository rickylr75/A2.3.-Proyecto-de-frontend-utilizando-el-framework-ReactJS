import React, { useEffect, useState } from 'react';
import styled from '@emotion/styled';
import { useAuth } from '../hooks/useAuth';
import { peliculasService } from '../services/peliculasService';
import { generosService } from '../services/generosService';
import type { Pelicula, PeliculaInput, Genero } from '../types';

const TopBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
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
  color: #14181c;
  font-weight: 700;
  border: none;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  padding: 9px 16px;
  font-size: 0.9rem;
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
  padding: 9px 14px;
  font-size: 0.9rem;
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
    border-color: ${({ theme }) => theme.colors.textSecondary};
  }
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
  color: ${({ active, theme }) => (active ? theme.colors.primary : '#3a4452')};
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
  background-color: rgba(0, 224, 84, 0.12);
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
  color: #cbd5e1;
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
  background-color: rgba(0, 0, 0, 0.15);
`;

const DateTag = styled.span`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const SmallButton = styled.button<{ variant?: 'danger' }>`
  background: transparent;
  border: 1px solid ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.border)};
  color: ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.textSecondary)};
  padding: 4px 10px;
  border-radius: ${({ theme }) => theme.borderRadius.sm};
  font-size: 0.78rem;
  cursor: pointer;

  &:hover {
    background-color: ${({ variant }) =>
        variant === 'danger' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(255, 255, 255, 0.05)'};
    color: ${({ theme, variant }) => (variant === 'danger' ? theme.colors.error : theme.colors.text)};
  }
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

export const PeliculasPage: React.FC = () => {
    const { token } = useAuth();
    const isDemo = token === 'demo-token-123';

    const [peliculas, setPeliculas] = useState<Pelicula[]>([]);
    const [generos, setGeneros] = useState<Genero[]>([]);
    const [filtroGenero, setFiltroGenero] = useState<string>('todos');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Control del formulario desplegable
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<string | number | null>(null);

    // Campos del formulario
    const [titulo, setTitulo] = useState('');
    const [director, setDirector] = useState('');
    const [anio, setAnio] = useState<number>(new Date().getFullYear());
    const [puntuacion, setPuntuacion] = useState<number>(4);
    const [resena, setResena] = useState('');
    const [fechaVista, setFechaVista] = useState<string>(new Date().toISOString().split('T')[0]);
    const [posterUrl, setPosterUrl] = useState('');
    const [generoId, setGeneroId] = useState<string | number>('');

    useEffect(() => {
        const loadData = async () => {
            if (!token) return;
            setLoading(true);
            setError('');

            if (isDemo) {
                setGeneros(DEMO_GENEROS);
                setPeliculas(DEMO_PELICULAS);
                setGeneroId(DEMO_GENEROS[0].id);
                setLoading(false);
                return;
            }

            try {
                const [pelisData, generosData] = await Promise.all([
                    peliculasService.getAll(token),
                    generosService.getAll(token),
                ]);
                setPeliculas(pelisData);
                setGeneros(generosData);
                if (generosData.length > 0) {
                    setGeneroId(generosData[0].id);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Error al cargar tus películas');
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [token, isDemo]);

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
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const [buscandoPoster, setBuscandoPoster] = useState(false);

    const handleAutocompletar = async () => {
        if (!titulo.trim()) return;
        setBuscandoPoster(true);
        try {
            // 1. Buscamos los 3 primeros resultados en Wikipedia en español con su enlace al artículo en inglés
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

            // Buscamos el primer resultado que tenga artículo en inglés
            const pageConIngles = pagesEs.find((p) => p.langlinks && p.langlinks.length > 0);
            const tituloIngles = pageConIngles?.langlinks?.[0]?.['*'];

            // 2. Pedimos el póster oficial en inglés con pilicense=any (incluye carátulas oficiales)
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

            // 3. Respaldo en español si no hubo suerte en inglés
            const pageConImgEs = pagesEs.find((p) => p.thumbnail?.source);
            if (pageConImgEs?.thumbnail?.source) {
                setPosterUrl(pageConImgEs.thumbnail.source);
            } else {
                alert('No se encontró póster automático para ese título, puedes pegar una URL manualmente.');
            }
        } catch {
            alert('Error de red al buscar la imagen.');
        } finally {
            setBuscandoPoster(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token || !titulo.trim()) return;
        setError('');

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

        if (isDemo) {
            if (editingId !== null) {
                setPeliculas((prev) =>
                    prev.map((p) => (p.id === editingId ? { ...p, ...payload } : p))
                );
            } else {
                const nueva: Pelicula = { id: Date.now(), ...payload };
                setPeliculas((prev) => [nueva, ...prev]);
            }
            resetForm();
            return;
        }

        try {
            if (editingId !== null) {
                const updated = await peliculasService.update(editingId, payload, token);
                setPeliculas((prev) => prev.map((p) => (p.id === editingId ? updated : p)));
            } else {
                const created = await peliculasService.create(payload, token);
                setPeliculas((prev) => [created, ...prev]);
            }
            resetForm();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'No se pudo guardar la película');
        }
    };

    const handleDelete = async (id: string | number) => {
        if (!token) return;
        if (!window.confirm('¿Eliminar esta película de tu diario?')) return;

        if (isDemo) {
            setPeliculas((prev) => prev.filter((p) => p.id !== id));
            return;
        }

        try {
            await peliculasService.delete(id, token);
            setPeliculas((prev) => prev.filter((p) => p.id !== id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Error al eliminar la película');
        }
    };

    const getGeneroNombre = (peli: Pelicula) => {
        if (peli.genero?.nombre) return peli.genero.nombre;
        const found = generos.find((g) => String(g.id) === String(peli.generoId));
        return found ? found.nombre : 'Sin género';
    };

    const peliculasFiltradas =
        filtroGenero === 'todos'
            ? peliculas
            : peliculas.filter((p) => String(p.generoId) === filtroGenero);

    return (
        <div>
            <TopBar>
                <Title>🎞️ Mis Películas ({peliculasFiltradas.length})</Title>
                <Controls>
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
                        {showForm ? '✕ Cerrar formulario' : '+ Registrar película'}
                    </PrimaryButton>
                </Controls>
            </TopBar>

            {error && (
                <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#ef4444', padding: '12px', borderRadius: '6px', marginBottom: '16px' }}>
                    {error}
                </div>
            )}

            {showForm && (
                <FormCard>
                    <h3 style={{ marginBottom: '16px', fontSize: '1.15rem' }}>
                        {editingId !== null ? '✏️ Editar entrada del diario' : '🎬 Registrar película vista'}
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
                                    title="Rellenar póster, director y año automáticamente"
                                    style={{ whiteSpace: 'nowrap' }}
                                >
                                    {buscandoPoster ? '⏳...' : '🔍 Auto'}
                                </SecondaryButton>
                            </div>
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
                                style={{ width: '100%', padding: '10px 12px', backgroundColor: '#14181c' }}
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
                            <SecondaryButton type="button" onClick={resetForm}>
                                Cancelar
                            </SecondaryButton>
                            <PrimaryButton type="submit">
                                {editingId !== null ? 'Guardar cambios' : 'Guardar en mi diario'}
                            </PrimaryButton>
                        </FullWidth>
                    </FormGrid>
                </FormCard>
            )}

            {loading ? (
                <p style={{ color: '#9ab' }}>Cargando tu diario de películas...</p>
            ) : peliculasFiltradas.length === 0 ? (
                <FormCard>
                    <p style={{ color: '#9ab' }}>No hay películas en esta vista. ¡Pulsa "+ Registrar película" para añadir la primera!</p>
                </FormCard>
            ) : (
                <MoviesGrid>
                    {peliculasFiltradas.map((peli) => (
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
                                        <span style={{ color: '#2c3440' }}>{'★'.repeat(5 - peli.puntuacion)}</span>
                                    </StarsDisplay>
                                </MovieInfo>
                            </CardTop>

                            <ReviewBox>"{peli.resena}"</ReviewBox>

                            <CardFooter>
                                <DateTag>Vista el {peli.fechaVista}</DateTag>
                                <div style={{ display: 'flex', gap: '6px' }}>
                                    <SmallButton type="button" onClick={() => handleEdit(peli)}>
                                        Editar
                                    </SmallButton>
                                    <SmallButton type="button" variant="danger" onClick={() => handleDelete(peli.id)}>
                                        Borrar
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