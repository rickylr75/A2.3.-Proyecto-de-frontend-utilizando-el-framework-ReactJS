import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import { peliculasService } from '../services/peliculasService';
import { generosService } from '../services/generosService';
import type { Pelicula, Genero } from '../types';

const PELICULAS_EJEMPLO: Pelicula[] = [
    {
        id: 1,
        titulo: 'Dune: Parte Dos',
        director: 'Denis Villeneuve',
        anio: 2024,
        puntuacion: 5,
        resena: 'Buen ritmo y sonido en sala.',
        fechaVista: '2026-11-10',
        generoId: 1,
    },
    {
        id: 2,
        titulo: 'Parásitos',
        director: 'Bong Joon-ho',
        anio: 2019,
        puntuacion: 5,
        resena: 'Muy bien llevada de principio a fin.',
        fechaVista: '2026-11-14',
        generoId: 2,
    },
    {
        id: 3,
        titulo: 'Spider-Man: Cruzando el Multiverso',
        director: 'Joaquim Dos Santos',
        anio: 2023,
        puntuacion: 4,
        resena: 'Visualmente muy trabajada.',
        fechaVista: '2026-11-18',
        generoId: 4,
    },
];

const GENEROS_EJEMPLO: Genero[] = [
    { id: 1, nombre: 'Ciencia Ficción', descripcion: '' },
    { id: 2, nombre: 'Thriller', descripcion: '' },
    { id: 3, nombre: 'Drama', descripcion: '' },
    { id: 4, nombre: 'Animación', descripcion: '' },
];

export function HomePage() {
    const { user, token } = useAuth();

    const {
        data: peliculas,
        loading: loadingPeliculas,
        error: errorPeliculas,
    } = useGet<Pelicula[]>(
        (authToken, signal) => peliculasService.getAll(authToken, undefined, signal),
        [],
        {
            enabled: Boolean(token),
            initialData: [],
            demoData: PELICULAS_EJEMPLO,
        }
    );

    const {
        data: generos,
        loading: loadingGeneros,
        error: errorGeneros,
    } = useGet<Genero[]>(
        (authToken) => generosService.getAll(authToken),
        [],
        {
            enabled: Boolean(token),
            initialData: [],
            demoData: GENEROS_EJEMPLO,
        }
    );

    const loading = loadingPeliculas || loadingGeneros;
    const error = errorPeliculas || errorGeneros;

    const media =
        peliculas.length > 0
            ? (peliculas.reduce((suma, p) => suma + p.puntuacion, 0) / peliculas.length).toFixed(1)
            : '0.0';

    const notasAltas = peliculas.filter((p) => p.puntuacion === 5).length;

    return (
        <div>
            <div className="cb-cabecera">
                <div>
                    <h2>Inicio</h2>
                    <p className="cb-subtitulo">Hola, {user?.nombre || 'Usuario'}. Resumen de tu registro.</p>
                </div>
            </div>

            {error && (
                <div className="cb-panel" style={{ marginBottom: '16px', color: 'var(--error, #ef4444)' }}>
                    {error}
                </div>
            )}

            <div className="cb-form-grid" style={{ marginBottom: '24px' }}>
                <div className="cb-panel" style={{ marginBottom: 0 }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--ambar)' }}>
                        {peliculas.length}
                    </div>
                    <div className="cb-ficha-meta">Películas</div>
                </div>

                <div className="cb-panel" style={{ marginBottom: 0 }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--ambar)' }}>
                        {media}
                    </div>
                    <div className="cb-ficha-meta">Media de nota</div>
                </div>

                <div className="cb-panel" style={{ marginBottom: 0 }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--ambar)' }}>
                        {notasAltas}
                    </div>
                    <div className="cb-ficha-meta">De 5 estrellas</div>
                </div>

                <div className="cb-panel" style={{ marginBottom: 0 }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--ambar)' }}>
                        {generos.length}
                    </div>
                    <div className="cb-ficha-meta">Géneros</div>
                </div>
            </div>

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                }}
            >
                <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Últimas vistas</h3>
                <Link to="/peliculas" style={{ color: 'var(--ambar)', fontSize: '0.9rem' }}>
                    Ver todas
                </Link>
            </div>

            {loading ? (
                <p className="cb-ficha-meta">Cargando resumen...</p>
            ) : peliculas.length === 0 ? (
                <div className="cb-panel" style={{ marginBottom: 0 }}>
                    <p className="cb-ficha-meta" style={{ margin: 0 }}>
                        Todavía no has registrado películas.{' '}
                        <Link to="/peliculas" style={{ color: 'var(--ambar)' }}>
                            Añade la primera
                        </Link>
                        .
                    </p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {peliculas.slice(0, 4).map((peli) => (
                        <div key={peli.id} className="cb-panel" style={{ marginBottom: 0, padding: '14px 16px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                                <div>
                                    <strong>{peli.titulo}</strong>{' '}
                                    <span className="cb-ficha-meta">
                                        ({peli.anio}) - {peli.director}
                                    </span>
                                    {peli.resena && <p className="cb-critica">{peli.resena}</p>}
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                    <div className="cb-nota">{'★'.repeat(peli.puntuacion)}</div>
                                    <div className="cb-ficha-meta">{peli.fechaVista}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}