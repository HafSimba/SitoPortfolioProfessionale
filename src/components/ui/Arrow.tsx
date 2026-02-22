import { useTranslation } from 'react-i18next';

type ArrowVariant = 'right' | 'up-right' | 'down';

const GLYPHS: Record<ArrowVariant, string> = {
    right: '→',
    'up-right': '↗',
    down: '↓',
};

interface ArrowProps {
    variant?: ArrowVariant;
    className?: string;
}

/**
 * Renders an ASCII directional glyph.
 * - The glyph itself is aria-hidden to avoid screen readers reading raw unicode.
 * - An sr-only span provides the semantic description.
 */
export function Arrow({ variant = 'right', className }: ArrowProps) {
    const { t } = useTranslation();

    const ariaKey: Record<ArrowVariant, string> = {
        right: 'accessibility.arrow_right',
        'up-right': 'accessibility.arrow_up_right',
        down: 'accessibility.arrow_down',
    };

    return (
        <span className={className}>
            <span aria-hidden="true">{GLYPHS[variant]}</span>
            <span className="sr-only">{t(ariaKey[variant])}</span>
        </span>
    );
}
