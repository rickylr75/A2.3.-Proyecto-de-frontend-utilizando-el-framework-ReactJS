import '@emotion/react';

declare module '@emotion/react' {
    export interface Theme {
        colors: {
            primary: string;
            primaryHover?: string;
            primarySoft?: string;
            secondary?: string;
            background: string;
            surface: string;
            surfaceElevated?: string;
            text: string;
            textSecondary: string;
            textMuted?: string;
            error: string;
            success: string;
            border: string;
            borderStrong?: string;
        };
        spacing: {
            xs: string;
            sm: string;
            md: string;
            lg: string;
            xl: string;
        };
        borderRadius: {
            sm: string;
            md: string;
            lg: string;
        };
        fonts: {
            body: string;
            heading: string;
        };
    }
}