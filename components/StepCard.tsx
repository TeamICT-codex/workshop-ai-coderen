import { ReactNode } from 'react';

interface StepCardProps {
    number: number;
    title: string;
    children: ReactNode;
    image?: string;
    imageAlt?: string;
}

export default function StepCard({ number, title, children, image, imageAlt }: StepCardProps) {
    return (
        <div className="step-card">
            <div className="step-number">{number}</div>
            <h3 className="step-title">{title}</h3>
            <div className="step-content">
                {children}
                {image && (
                    <div className="step-image">
                        <img src={image} alt={imageAlt || title} />
                    </div>
                )}
            </div>
        </div>
    );
}
