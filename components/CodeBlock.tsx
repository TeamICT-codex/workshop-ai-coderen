'use client';

import { useState } from 'react';

interface CodeBlockProps {
    language?: string;
    children: string;
}

export default function CodeBlock({ language = 'code', children }: CodeBlockProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(children);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="code-block">
            <div className="code-header">
                <span className="code-language">{language}</span>
                <button className="code-copy-btn" onClick={handleCopy}>
                    {copied ? '✓ Gekopieerd!' : '📋 Kopiëren'}
                </button>
            </div>
            <div className="code-content">
                <pre>{children}</pre>
            </div>
        </div>
    );
}
