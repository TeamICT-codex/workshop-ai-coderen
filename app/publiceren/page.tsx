import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';

export default function PublicerenPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">📤</span>
                    <span>Deel 7: Publiceren & Delen</span>
                </h1>
                <p className="page-subtitle">
                    Maak je app toegankelijk voor iedereen
                </p>
            </div>

            <section>
                <h2>Je complete publicatieflow</h2>
                <p>Je hebt nu alle onderdelen geleerd. Hier is het complete overzicht:</p>

                <div className="card">
                    <CodeBlock language="text">
                        {`💻 Code in VS Code
    ↓
📤 Push naar GitHub
    ↓
⚡ Vercel bouwt automatisch
    ↓
🌐 App online op jouw-app.vercel.app
    ↓
🔗 Deel de URL!
    ↓
👥 Gebruikers (leerlingen, collega's)`}
                    </CodeBlock>
                </div>
            </section>

            <section>
                <h2>🔗 Manieren om te delen</h2>

                <h3>1. Directe Link</h3>
                <p>De eenvoudigste manier - deel gewoon de URL:</p>
                <div className="card" style={{ textAlign: 'center', fontSize: '1.25rem' }}>
                    <code>https://mijn-quiz-app.vercel.app</code>
                </div>

                <h3>2. QR-Code</h3>
                <p>Maak een QR-code die leerlingen kunnen scannen met hun telefoon of tablet:</p>

                <StepCard number={1} title="Ga naar een QR-generator">
                    <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                        <ExternalLink href="https://www.qr-code-generator.com">
                            qr-code-generator.com
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Plak je URL">
                    <p>Kopieer je Vercel URL en plak deze in het invoerveld.</p>
                </StepCard>

                <StepCard number={3} title="Download en print">
                    <p>
                        Download de QR-code als afbeelding. Je kunt deze:
                    </p>
                    <ul>
                        <li>Printen en ophangen in de klas</li>
                        <li>Toevoegen aan een werkblad</li>
                        <li>Projecteren op het bord</li>
                    </ul>
                </StepCard>

                <TipBox type="tip">
                    QR-codes werken perfect op schooltablets en Chromebooks -
                    leerlingen hoeven geen lange URL's in te typen!
                </TipBox>

                <h3>3. Korte URL</h3>
                <p>Maak een makkelijk te onthouden link:</p>

                <StepCard number={1} title="Ga naar Bitly">
                    <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                        <ExternalLink href="https://bit.ly">
                            bit.ly
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Plak je URL en maak korter">
                    <p>Je krijgt een link zoals:</p>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <code>bit.ly/tafelquiz-3b</code>
                    </div>
                </StepCard>

                <TipBox type="info">
                    Met een gratis Bitly account kun je ook eigen korte namen kiezen,
                    zoals <code>bit.ly/rekenen-groep5</code>
                </TipBox>

                <h3>4. Embed in je LMS</h3>
                <p>
                    Voeg je app toe aan Smartschool, Google Classroom, of een ander
                    Learning Management System:
                </p>
                <CodeBlock language="html">
                    {`<iframe 
  src="https://jouw-app.vercel.app" 
  width="100%" 
  height="600"
  frameborder="0">
</iframe>`}
                </CodeBlock>
                <p>
                    Plak deze code in een HTML-blok of embed-optie van je LMS.
                </p>
            </section>

            <section>
                <h2>📋 Checklist voor publiceren</h2>
                <p>Voordat je deelt, controleer deze punten:</p>

                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>Mobiel testen</strong> - Open je app op je telefoon</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>Verschillende browsers</strong> - Test in Chrome, Firefox, Safari</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>Laadtijd controleren</strong> - Laadt binnen 3 seconden?</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>Alle functies testen</strong> - Doorloop de hele app</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>Environment variables</strong> - Staan in Vercel als nodig</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>URL getest</strong> - Open de productie URL</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>QR-code gemaakt</strong> - Klaar om te printen</span>
                    </li>
                    <li>
                        <span className="checklist-icon">□</span>
                        <span><strong>Backup op GitHub</strong> - Alles gepusht</span>
                    </li>
                </ul>
            </section>

            <section>
                <h2>🏫 Tips voor gebruik in de klas</h2>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Tip</th>
                                <th>Waarom</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Test op verschillende apparaten</td>
                                <td>Leerlingen gebruiken tablets, Chromebooks, telefoons</td>
                            </tr>
                            <tr>
                                <td>Maak een korte URL</td>
                                <td>Makkelijker over te typen, minder fouten</td>
                            </tr>
                            <tr>
                                <td>Print een QR-code</td>
                                <td>Snel scannen, geen typen nodig</td>
                            </tr>
                            <tr>
                                <td>Test het schoolnetwerk</td>
                                <td>Sommige scholen blokkeren bepaalde sites</td>
                            </tr>
                            <tr>
                                <td>Heb een offline backup</td>
                                <td>Voor als internet uitvalt</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TipBox type="warning" title="Schoolnetwerk">
                    Test je app op het schoolnetwerk voordat je hem in de les gebruikt.
                    Sommige firewalls blokkeren onbekende domeinen.
                    Vraag eventueel je ICT-coördinator om <code>vercel.app</code> toe te staan.
                </TipBox>
            </section>

            <section>
                <h2>📢 Je project delen met collega's</h2>
                <p>Wil je dat collega's je app ook kunnen gebruiken of aanpassen?</p>

                <h3>Optie 1: Deel alleen de app</h3>
                <p>Geef ze simpelweg de URL - ze kunnen de app gebruiken.</p>

                <h3>Optie 2: Deel ook de code (via GitHub)</h3>
                <ol>
                    <li>Zorg dat je repository <strong>Public</strong> is</li>
                    <li>Deel je GitHub URL: <code>github.com/jouwnaam/jouw-app</code></li>
                    <li>Collega's kunnen:
                        <ul>
                            <li>Je code bekijken en ervan leren</li>
                            <li>"Forken" om hun eigen versie te maken</li>
                            <li>Suggesties doen via Pull Requests</li>
                        </ul>
                    </li>
                </ol>

                <TipBox type="tip">
                    Open source delen is een geweldige manier om samen te werken
                    en de onderwijsgemeenschap te helpen!
                </TipBox>
            </section>

            <section>
                <h2>✅ Samenvatting</h2>
                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt QR-codes maken voor je app</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt korte URLs maken met Bitly</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt je app embedden in een LMS</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kent de checklist voor publiceren</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    Dingen gaan niet altijd perfect. In het volgende deel behandelen we
                    veelvoorkomende problemen en hoe je ze oplost.
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/supabase"
                prevLabel="Supabase"
                nextHref="/troubleshooting"
                nextLabel="Troubleshooting"
            />
        </>
    );
}
