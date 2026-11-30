import { useCallback, useState } from 'react';
import { useAuth } from './useAuth';

export function usePrivateMutation<TInput, TOutput = void>() {
    const { token } = useAuth();
    const isDemo = token === 'demo-token-123';

    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');

    const mutate = useCallback(
        async (
            action: (token: string, input: TInput) => Promise<TOutput>,
            input: TInput,
            demoAction?: (input: TInput) => TOutput | Promise<TOutput>
        ): Promise<TOutput | undefined> => {
            if (!token) {
                setError('Sesión no válida');
                return undefined;
            }

            setLoading(true);
            setError('');

            try {
                if (isDemo && demoAction) {
                    return await demoAction(input);
                }
                return await action(token, input);
            } catch (err) {
                const msg = err instanceof Error ? err.message : 'Error en la operación';
                setError(msg);
                return undefined;
            } finally {
                setLoading(false);
            }
        },
        [token, isDemo]
    );

    return { mutate, loading, error, setError };
}