import { apiFetch } from './api';
import type { Pelicula, PeliculaInput } from '../types';

export interface PeliculasQueryParams {
    buscar?: string;
    generoId?: string | number;
}

function buildPeliculasQuery(params?: PeliculasQueryParams): string {
    if (!params) return '';

    const searchParams = new URLSearchParams();
    const termino = params.buscar?.trim();

    if (termino) {
        searchParams.set('buscar', termino);
    }

    if (params.generoId && String(params.generoId) !== 'todos') {
        searchParams.set('generoId', String(params.generoId));
    }

    const queryString = searchParams.toString();
    return queryString ? `?${queryString}` : '';
}

export const peliculasService = {
    getAll: (token: string, params?: PeliculasQueryParams, signal?: AbortSignal) =>
        apiFetch<Pelicula[]>(`/peliculas${buildPeliculasQuery(params)}`, {
            method: 'GET',
            token,
            signal,
        }),

    getById: (id: string | number, token: string, signal?: AbortSignal) =>
        apiFetch<Pelicula>(`/peliculas/${id}`, {
            method: 'GET',
            token,
            signal,
        }),

    create: (data: PeliculaInput, token: string) =>
        apiFetch<Pelicula>('/peliculas', {
            method: 'POST',
            body: JSON.stringify(data),
            token,
        }),

    update: (id: string | number, data: PeliculaInput, token: string) =>
        apiFetch<Pelicula>(`/peliculas/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data),
            token,
        }),

    delete: (id: string | number, token: string) =>
        apiFetch<void>(`/peliculas/${id}`, {
            method: 'DELETE',
            token,
        }),
};