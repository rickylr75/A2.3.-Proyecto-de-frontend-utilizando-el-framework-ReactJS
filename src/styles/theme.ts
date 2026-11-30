import type { Theme } from '@emotion/react';

export const theme: Theme = {
    colors: {
        background: '#09090b',
        surface: '#111114',
        surfaceElevated: '#18181d',
        primary: '#f59e0b',
        primaryHover: '#d97706',
        primarySoft: 'rgba(245, 158, 11, 0.14)',
        text: '#f4f4f5',
        textSecondary: '#a1a1aa',
        textMuted: '#71717a',
        border: 'rgba(255, 255, 255, 0.08)',
        borderStrong: 'rgba(245, 158, 11, 0.35)',
        error: '#e11d48',
        success: '#f59e0b',
    },
    spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
    },
    borderRadius: {
        sm: '6px',
        md: '8px',
        lg: '12px',
    },
    fonts: {
        body: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        heading: 'Georgia, "Times New Roman", serif',
    },
};

export type AppTheme = typeof theme;