import TipBox from '@/components/TipBox';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';

export default function VolgendStappenPage() {
    const beginnerProjects = [
        'Digitale flashcards app',
        'Simpele timer/stopwatch',
        'Interactieve woordenlijst',
        'Rekentrainer (optellen, aftrekken)',
    ];

    const intermediateProjects = [
        'Klassenlijst met zoekfunctie',
        'Quiz met scorebord en ranglijst',
        'Eenvoudige kanban board',
        'Boekenlijst met favorieten',
    ];

    const advancedProjects = [
        'App met gebruikersaccounts (login)',
        'Realtime samenwerkingstool',
        'Dashboard met grafieken',
        'Portfolio website met CMS',
    ];

    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">🎯</span>
                    <span>Deel 9: Volgende Stappen</span>
                </h1>
                <p className="page-subtitle">
                    Blijf leren en groeien als AI-ondersteunde ontwikkelaar
                </p>
            </div>

            <section>
                <h2>🎉 Gefeliciteerd!</h2>
                <p>
                    Je hebt de volledige workshop doorlopen! Je kent nu het complete traject
                    van idee tot gepubliceerde applicatie:
                </p>

                <div className="card">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                        <span style={{ fontSize: '2rem' }}>💬</span>
                        <span style={{ fontSize: '1.5rem', alignSelf: 'center' }}>→</span>
                        <span style={{ fontSize: '2rem' }}>🔥</span>
                        <span style={{ fontSize: '1.5rem', alignSelf: 'center' }}>→</span>
                        <span style={{ fontSize: '2rem' }}>🚀</span>
                        <span style={{ fontSize: '1.5rem', alignSelf: 'center' }}>→</span>
                        <span style={{ fontSize: '2rem' }}>📦</span>
                        <span style={{ fontSize: '1.5rem', alignSelf: 'center' }}>→</span>
                        <span style={{ fontSize: '2rem' }}>🌐</span>
                        <span style={{ fontSize: '1.5rem', alignSelf: 'center' }}>→</span>
                        <span style={{ fontSize: '2rem' }}>🗄️</span>
                        <span style={{ fontSize: '1.5rem', alignSelf: 'center' }}>→</span>
                        <span style={{ fontSize: '2rem' }}>📤</span>
                    </div>
                    <p style={{ textAlign: 'center', marginTop: '1rem', marginBottom: 0 }}>
                        AI Studio → Firebase Studio → Antigravity → GitHub → Vercel → Supabase → Publiceren!
                    </p>
                </div>
            </section>

            <section>
                <h2>🔑 Belangrijkste inzichten</h2>

                <TipBox type="danger" title="Onthoud deze 5 punten">
                    <ol style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li><strong>Je hoeft geen programmeur te zijn</strong> om nuttige apps te maken</li>
                        <li><strong>Begin klein</strong> en bouw stap voor stap uit</li>
                        <li><strong>Iteratie is de sleutel</strong> - je eerste versie hoeft niet perfect te zijn</li>
                        <li><strong>AI is je partner</strong> - vraag gerust om uitleg en hulp</li>
                        <li><strong>Publiceren en delen</strong> maakt je werk waardevol voor anderen</li>
                    </ol>
                </TipBox>
            </section>

            <section>
                <h2>💡 Projectideeën</h2>
                <p>Hier zijn ideeën om mee te oefenen, geordend op moeilijkheid:</p>

                <h3>🟢 Niveau 1: Beginner</h3>
                <ul className="goals-list">
                    {beginnerProjects.map((project, index) => (
                        <li key={index}>{project}</li>
                    ))}
                </ul>

                <h3>🟡 Niveau 2: Gemiddeld</h3>
                <ul className="goals-list">
                    {intermediateProjects.map((project, index) => (
                        <li key={index}>{project}</li>
                    ))}
                </ul>

                <h3>🔴 Niveau 3: Gevorderd</h3>
                <ul className="goals-list">
                    {advancedProjects.map((project, index) => (
                        <li key={index}>{project}</li>
                    ))}
                </ul>

                <TipBox type="tip">
                    Begin met een project dat je echt zou gebruiken in je lespraktijk.
                    Motivatie is de beste leermeester!
                </TipBox>
            </section>

            <section>
                <h2>📚 Blijven leren</h2>

                <h3>Online Cursussen (Gratis)</h3>
                <ul>
                    <li>
                        <ExternalLink href="https://web.dev/learn">
                            web.dev/learn
                        </ExternalLink>
                        {' '}- Google's officiële web development cursussen
                    </li>
                    <li>
                        <ExternalLink href="https://www.freecodecamp.org">
                            freeCodeCamp
                        </ExternalLink>
                        {' '}- Uitgebreide gratis programmeren leren
                    </li>
                    <li>
                        <ExternalLink href="https://cs50.harvard.edu">
                            CS50
                        </ExternalLink>
                        {' '}- Harvard's beroemde introductie tot Computer Science
                    </li>
                    <li>
                        <ExternalLink href="https://nextjs.org/learn">
                            Next.js Tutorial
                        </ExternalLink>
                        {' '}- Officiële Next.js leercursus
                    </li>
                </ul>

                <h3>Documentatie</h3>
                <ul>
                    <li>
                        <ExternalLink href="https://nextjs.org/docs">
                            Next.js Docs
                        </ExternalLink>
                        {' '}- Alles over Next.js
                    </li>
                    <li>
                        <ExternalLink href="https://supabase.com/docs">
                            Supabase Docs
                        </ExternalLink>
                        {' '}- Database en authenticatie
                    </li>
                    <li>
                        <ExternalLink href="https://vercel.com/docs">
                            Vercel Docs
                        </ExternalLink>
                        {' '}- Deployment en hosting
                    </li>
                </ul>

                <h3>Communities</h3>
                <ul>
                    <li><strong>Reddit:</strong> r/learnprogramming, r/webdev</li>
                    <li><strong>Discord:</strong> Next.js, Supabase, en Vercel hebben actieve servers</li>
                    <li><strong>Lokaal:</strong> CoderDojo België/Nederland voor jongeren</li>
                </ul>
            </section>

            <section>
                <h2>🤝 Deel je kennis</h2>
                <p>Nu je deze vaardigheden hebt, kun je anderen helpen:</p>

                <ul>
                    <li>
                        <strong>Leer het door aan collega's</strong> - De beste manier om te leren is door te onderwijzen
                    </li>
                    <li>
                        <strong>Help leerlingen met projecten</strong> - Begeleid ze bij hun eigen apps
                    </li>
                    <li>
                        <strong>Deel je projecten open source</strong> - Op GitHub kunnen anderen ervan leren
                    </li>
                    <li>
                        <strong>Schrijf over je ervaringen</strong> - Een blog of artikel helpt de community
                    </li>
                </ul>
            </section>

            <section>
                <h2>📝 Workshopreflectie</h2>
                <p>Neem even de tijd om te reflecteren:</p>

                <div className="card">
                    <ol style={{ marginBottom: 0 }}>
                        <li style={{ marginBottom: '1rem' }}>
                            <strong>Wat vond je het meest waardevol aan deze workshop?</strong>
                        </li>
                        <li style={{ marginBottom: '1rem' }}>
                            <strong>Welk type applicatie zou je graag maken voor je lessen?</strong>
                        </li>
                        <li style={{ marginBottom: '1rem' }}>
                            <strong>Welke ondersteuning heb je nog nodig om zelfstandig verder te gaan?</strong>
                        </li>
                        <li>
                            <strong>Wat is je eerste project dat je gaat bouwen?</strong>
                        </li>
                    </ol>
                </div>
            </section>

            <section style={{ textAlign: 'center', padding: '2rem 0' }}>
                <TipBox type="tip" title="Veel succes!">
                    Onthoud: elke expert was ooit een beginner.
                    De beste manier om te leren is door te doen.
                    Start vandaag nog met je eerste project! 🚀
                </TipBox>

                <div style={{ marginTop: '2rem' }}>
                    <a href="/" className="btn btn-primary btn-lg">
                        <span>← Terug naar Start</span>
                    </a>
                </div>
            </section>

            <PageNavigation
                prevHref="/troubleshooting"
                prevLabel="Troubleshooting"
            />
        </>
    );
}
