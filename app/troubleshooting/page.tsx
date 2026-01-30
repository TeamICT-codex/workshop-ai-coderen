import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import PageNavigation from '@/components/PageNavigation';

export default function TroubleshootingPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">🔧</span>
                    <span>Deel 8: Troubleshooting</span>
                </h1>
                <p className="page-subtitle">
                    Veelvoorkomende problemen en hoe je ze oplost
                </p>
            </div>

            <section>
                <h2>🐛 Algemene problemen</h2>

                <div className="card">
                    <h3>❌ "Mijn code werkt niet"</h3>
                    <ol>
                        <li><strong>Lees de foutmelding</strong> - Vaak staat er precies wat er mis is</li>
                        <li><strong>Vraag de AI</strong> - Kopieer de foutmelding en vraag om uitleg</li>
                        <li><strong>Start opnieuw</strong> - Soms helpt het om de preview te vernieuwen</li>
                    </ol>
                    <CodeBlock language="prompt">
                        {`Ik krijg deze foutmelding: [plak fout hier]
Wat is er mis en hoe los ik dit op?`}
                    </CodeBlock>
                </div>

                <div className="card">
                    <h3>❌ "De AI begrijpt me niet"</h3>
                    <ul>
                        <li>Wees <strong>specifieker</strong> in je beschrijving</li>
                        <li>Geef <strong>voorbeelden</strong> van wat je bedoelt</li>
                        <li><strong>Splits</strong> complexe verzoeken op in kleinere stappen</li>
                        <li>Beschrijf het <strong>huidige gedrag</strong> vs het <strong>gewenste gedrag</strong></li>
                    </ul>
                </div>

                <div className="card">
                    <h3>❌ "Mijn app ziet er anders uit op mobiel"</h3>
                    <p>De app is waarschijnlijk niet responsive. Vraag de AI:</p>
                    <CodeBlock language="prompt">
                        {`Maak deze app responsive zodat hij er goed uitziet op telefoons en tablets.
Gebruik flexbox of CSS grid en pas de lettergroottes aan voor kleine schermen.`}
                    </CodeBlock>
                </div>
            </section>

            <section>
                <h2>📦 GitHub-problemen</h2>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Probleem</th>
                                <th>Oorzaak</th>
                                <th>Oplossing</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Push wordt geweigerd</strong></td>
                                <td>Niet ingelogd of geen rechten</td>
                                <td>Voer <code>gh auth login</code> uit in terminal</td>
                            </tr>
                            <tr>
                                <td><strong>Conflicten bij merge</strong></td>
                                <td>Wijzigingen op beide plekken</td>
                                <td>Pull eerst, los conflicten op, dan push</td>
                            </tr>
                            <tr>
                                <td><strong>Repository niet gevonden</strong></td>
                                <td>Verkeerde URL of private repo</td>
                                <td>Check de exacte URL, maak public indien nodig</td>
                            </tr>
                            <tr>
                                <td><strong>node_modules geüpload</strong></td>
                                <td>Geen .gitignore</td>
                                <td>Voeg <code>node_modules/</code> toe aan .gitignore</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TipBox type="tip" title=".gitignore controleren">
                    Zorg dat je project een <code>.gitignore</code> bestand heeft met minimaal:
                </TipBox>
                <CodeBlock language="text">
                    {`node_modules/
.env
.env.local
.next/`}
                </CodeBlock>
            </section>

            <section>
                <h2>🌐 Vercel-problemen</h2>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Probleem</th>
                                <th>Oorzaak</th>
                                <th>Oplossing</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Build Failed</strong></td>
                                <td>Code-fout of ontbrekende dependencies</td>
                                <td>Check de build logs in Vercel dashboard</td>
                            </tr>
                            <tr>
                                <td><strong>404 Not Found</strong></td>
                                <td>Pagina bestaat niet of verkeerde route</td>
                                <td>Controleer je bestandsstructuur in /app</td>
                            </tr>
                            <tr>
                                <td><strong>Environment variables niet gevonden</strong></td>
                                <td>Niet toegevoegd in Vercel</td>
                                <td>Settings → Environment Variables → Add</td>
                            </tr>
                            <tr>
                                <td><strong>Werkt lokaal, niet online</strong></td>
                                <td>Verschillende env vars</td>
                                <td>Zorg dat alle .env vars ook in Vercel staan</td>
                            </tr>
                            <tr>
                                <td><strong>Oude versie blijft staan</strong></td>
                                <td>Cache probleem</td>
                                <td>Clear browser cache of gebruik incognito</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TipBox type="info" title="Build logs bekijken">
                    <ol style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li>Ga naar je project in Vercel</li>
                        <li>Klik op "Deployments"</li>
                        <li>Klik op de gefaalde deployment</li>
                        <li>Bekijk de "Build Logs" voor details</li>
                    </ol>
                </TipBox>
            </section>

            <section>
                <h2>🗄️ Supabase-problemen</h2>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Probleem</th>
                                <th>Oorzaak</th>
                                <th>Oplossing</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Kan niet verbinden</strong></td>
                                <td>Verkeerde URL of key</td>
                                <td>Check Settings → API voor juiste credentials</td>
                            </tr>
                            <tr>
                                <td><strong>Permission denied</strong></td>
                                <td>Row Level Security (RLS)</td>
                                <td>Voeg policies toe of schakel RLS tijdelijk uit</td>
                            </tr>
                            <tr>
                                <td><strong>Data wordt niet opgeslagen</strong></td>
                                <td>Fout in insert query</td>
                                <td>Check console voor error messages</td>
                            </tr>
                            <tr>
                                <td><strong>CORS error</strong></td>
                                <td>Verkeerde configuratie</td>
                                <td>Check dat je de anon key gebruikt, niet service key</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TipBox type="warning" title="Row Level Security (RLS)">
                    Supabase schakelt standaard RLS in voor nieuwe tabellen.
                    Dit betekent dat niemand data kan lezen/schrijven zonder policies.
                    <br /><br />
                    <strong>Quick fix voor development:</strong> In Table Editor, klik op je tabel →
                    "RLS Disabled" toggle om tijdelijk uit te schakelen.
                    <br /><br />
                    <strong>Voor productie:</strong> Voeg proper policies toe via Authentication → Policies.
                </TipBox>
            </section>

            <section>
                <h2>❓ Veelgestelde vragen</h2>

                <div className="card">
                    <h4>V: Moet ik kunnen programmeren om deze tools te gebruiken?</h4>
                    <p>
                        <strong>A:</strong> Nee! Je beschrijft wat je wilt in gewone taal en de AI schrijft de code.
                        Het helpt wel om basisconcepten te begrijpen, maar dat leer je al doende.
                    </p>
                </div>

                <div className="card">
                    <h4>V: Is dit allemaal echt gratis?</h4>
                    <p>
                        <strong>A:</strong> Ja! Alle tools hebben ruime gratis tiers:
                    </p>
                    <ul style={{ marginBottom: 0 }}>
                        <li>Google AI Studio - Volledig gratis</li>
                        <li>Firebase Studio - Gratis tier beschikbaar</li>
                        <li>GitHub - Gratis voor public repositories</li>
                        <li>Vercel - 100GB bandwidth/maand gratis</li>
                        <li>Supabase - 500MB database, 2GB bandwidth gratis</li>
                    </ul>
                </div>

                <div className="card">
                    <h4>V: Kunnen leerlingen dit ook zelf leren?</h4>
                    <p>
                        <strong>A:</strong> Absoluut! Deze tools zijn toegankelijk voor leerlingen vanaf
                        ongeveer 12 jaar. Jongere leerlingen kunnen met begeleiding ook mooie dingen maken.
                    </p>
                </div>

                <div className="card">
                    <h4>V: Heb ik altijd internet nodig?</h4>
                    <p>
                        <strong>A:</strong> Ja, deze tools werken via internet.
                        Je kunt wel lokaal werken in VS Code zonder internet,
                        maar voor AI-hulp, deployment en database heb je verbinding nodig.
                    </p>
                </div>

                <div className="card">
                    <h4>V: Hoe veilig zijn mijn gegevens?</h4>
                    <p>
                        <strong>A:</strong> Google, Vercel en Supabase volgen strikte privacy-richtlijnen.
                        Voor gevoelige leerlingdata is extra aandacht nodig voor GDPR-compliance.
                        Raadpleeg je ICT-coördinator of DPO bij twijfel.
                    </p>
                </div>

                <div className="card">
                    <h4>V: Wat als mijn gratis limiet op is?</h4>
                    <p>
                        <strong>A:</strong> De gratis limieten zijn ruim genoeg voor educatief gebruik.
                        Als je toch tegen limieten aanloopt, kun je upgraden naar betaalde plannen
                        of een nieuw project starten.
                    </p>
                </div>
            </section>

            <section>
                <h2>🆘 Hulp nodig?</h2>
                <p>Als je er echt niet uitkomt:</p>

                <ul>
                    <li>
                        <strong>Vraag de AI</strong> - Beschrijf je probleem zo specifiek mogelijk
                    </li>
                    <li>
                        <strong>Google de foutmelding</strong> - Vaak heeft iemand anders hetzelfde probleem gehad
                    </li>
                    <li>
                        <strong>Stack Overflow</strong> - Zoek of stel een vraag op{' '}
                        <a href="https://stackoverflow.com" target="_blank" rel="noopener noreferrer">
                            stackoverflow.com
                        </a>
                    </li>
                    <li>
                        <strong>Officiële documentatie</strong>:
                        <ul>
                            <li><a href="https://nextjs.org/docs" target="_blank" rel="noopener noreferrer">Next.js Docs</a></li>
                            <li><a href="https://vercel.com/docs" target="_blank" rel="noopener noreferrer">Vercel Docs</a></li>
                            <li><a href="https://supabase.com/docs" target="_blank" rel="noopener noreferrer">Supabase Docs</a></li>
                        </ul>
                    </li>
                </ul>

                <TipBox type="tip" title="Tip voor het vragen om hulp">
                    Geef altijd: (1) wat je probeert te doen, (2) wat je hebt geprobeerd,
                    (3) de exacte foutmelding, en (4) relevante code.
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/publiceren"
                prevLabel="Publiceren & Delen"
                nextHref="/volgende-stappen"
                nextLabel="Volgende Stappen"
            />
        </>
    );
}
