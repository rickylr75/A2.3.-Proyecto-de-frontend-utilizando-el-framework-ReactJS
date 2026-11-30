import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from './useAuth';

interface UseGetOptions<T> {
    enabled?: boolean;
    initialData: T;
    demoData?: T;
}

export function useGet<T>(
    fetcher: (token: string, signal: AbortSignal) => Promise<T>,
    deps: React.DependencyList,
    options: UseGetOptions<T>
) {
    const { token } = useAuth();
    const isDemo = token === 'demo-token-123';
    const enabled = options.enabled ?? true;

    const [data, setData] = useState<T>(options.initialData);
    const [loading, setLoading] = useState<boolean>(enabled);
    const [error, setError] = useState<string>('');

    const fetcherRef = useRef(fetcher);
    fetcherRef.current = fetcher;

    const demoDataRef = useRef(options.demoData);
    demoDataRef.current = options.demoData;

    const execute = useCallback(
        async (signal?: AbortSignal) => {
            if (!token || !enabled) {
                setLoading(false);
                return;
            }

            if (isDemo && demoDataRef.current !== undefined) {
                setData(demoDataRef.current);
                setError('');
                setLoading(false);
                return;
            }

            const controller = signal ? null : new AbortController();
            const activeSignal = signal ?? controller!.signal;

            setLoading(true);
            setError('');

            try {
                const result = await fetcherRef.current(token, activeSignal);
                if (!activeSignal.aborted) {
                    setData(result);
                }
            } catch (err) {
                if (activeSignal.aborted) return;
                if (err instanceof DOMException && err.name === 'AbortError') return;
                setError(err instanceof Error ? err.message : 'Error al consultar los datos');
            } finally {
                if (!activeSignal.aborted) {
                    setLoading(false);
                }
            }
        },
        [token, enabled, isDemo]
    );

    useEffect(() => {
        if (!enabled) {
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        execute(controller.signal);

        return () => controller.abort();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [execute, enabled, ...deps]);

    const refetch = useCallback(() => execute(), [execute]);

    return { data, setData, loading, error, setError, refetch };
}