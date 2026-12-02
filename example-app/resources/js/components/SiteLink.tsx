import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';

// The static export has no server to answer Inertia's page requests, so it uses full page loads...
const isStaticExport = import.meta.env.VITE_STATIC_EXPORT === 'true';

interface Props {
    href: string;
    className?: string;
    children: ReactNode;
}

export default function SiteLink({ href, className, children }: Props) {
    return isStaticExport ? (
        <a href={href} className={className}>
            {children}
        </a>
    ) : (
        <Link href={href} className={className}>
            {children}
        </Link>
    );
}
