import Image from 'next/image';

interface IllustrationProps {
    src: string;
    alt: string;
    caption?: string;
}

export default function Illustration({ src, alt, caption }: IllustrationProps) {
    return (
        <div className="illustration">
            <Image
                src={src}
                alt={alt}
                width={600}
                height={400}
                style={{ width: '100%', height: 'auto' }}
            />
            {caption && (
                <p className="illustration-caption">{caption}</p>
            )}
        </div>
    );
}
