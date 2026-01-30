import Link from 'next/link';

interface PageNavigationProps {
    prevHref?: string;
    prevLabel?: string;
    nextHref?: string;
    nextLabel?: string;
}

export default function PageNavigation({ prevHref, prevLabel, nextHref, nextLabel }: PageNavigationProps) {
    return (
        <div className="page-navigation">
            {prevHref ? (
                <Link href={prevHref} className="nav-arrow">
                    <span>←</span>
                    <div>
                        <div className="nav-arrow-label">Vorige</div>
                        <div className="nav-arrow-title">{prevLabel}</div>
                    </div>
                </Link>
            ) : <div />}

            {nextHref ? (
                <Link href={nextHref} className="nav-arrow">
                    <div style={{ textAlign: 'right' }}>
                        <div className="nav-arrow-label">Volgende</div>
                        <div className="nav-arrow-title">{nextLabel}</div>
                    </div>
                    <span>→</span>
                </Link>
            ) : <div />}
        </div>
    );
}
