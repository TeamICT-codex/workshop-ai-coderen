import { ReactNode } from 'react';

type TipType = 'tip' | 'info' | 'warning' | 'danger';

interface TipBoxProps {
    type: TipType;
    title?: string;
    children: ReactNode;
}

const icons: Record<TipType, string> = {
    tip: '💡',
    info: 'ℹ️',
    warning: '⚠️',
    danger: '🚨',
};

const defaultTitles: Record<TipType, string> = {
    tip: 'Tip',
    info: 'Info',
    warning: 'Let op',
    danger: 'Belangrijk',
};

export default function TipBox({ type, title, children }: TipBoxProps) {
    return (
        <div className={`tip-box ${type}`}>
            <span className="tip-box-icon">{icons[type]}</span>
            <div className="tip-box-content">
                <div className="tip-box-title">{title || defaultTitles[type]}</div>
                <div>{children}</div>
            </div>
        </div>
    );
}
