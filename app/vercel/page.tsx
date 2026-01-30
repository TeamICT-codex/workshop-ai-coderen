import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';
import Illustration from '@/components/Illustration';

export default function VercelPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">🌐</span>
                    <span>Deel 5: Vercel</span>
                </h1>
                <p className="page-subtitle">
                    Je applicatie online zetten in enkele klikken
                </p>
            </div>

            <section>
                <h2>Waarom Vercel?</h2>
                <TipBox type="danger" title="Vercel is de makkelijkste manier om te publiceren">
                    <ul style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li>✅ <strong>Gratis</strong> voor persoonlijk gebruik</li>
                        <li>✅ <strong>Automatisch</strong> - elke GitHub push = nieuwe versie online</li>
                        <li>✅ <strong>Snel</strong> - wereldwijd snelle laadtijden</li>
                        <li>✅ <strong>SSL inbegrepen</strong> - veilige https:// URL</li>
                    </ul>
                </TipBox>

                <div className="card">
                    <h4>Hoe werkt het?</h4>
                    <CodeBlock language="text">
                        {`📝 Code wijzigen  →  📤 Push naar GitHub  →  🔄 Vercel detecteert
                                                    ↓
👥 Gebruikers    ←  🌐 Live op internet  ←  🏗️ Bouwt je app`}
                    </CodeBlock>
                    <p style={{ marginTop: '1rem', marginBottom: 0 }}>
                        Het beste: dit gebeurt <strong>automatisch</strong> elke keer dat je code naar GitHub pusht!
                    </p>
                </div>
            </section>

            <section>
                <h2>🚀 Vercel-account aanmaken</h2>

                <StepCard number={1} title="Ga naar Vercel">
                    <p>Open je browser en surf naar:</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://vercel.com">
                            vercel.com
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Klik op Sign Up">
                    <p>Je vindt deze knop rechtsboven.</p>
                </StepCard>

                <StepCard number={3} title="Kies Continue with GitHub">
                    <p>
                        Dit is de aanbevolen methode! Door je GitHub te koppelen,
                        kan Vercel automatisch je projecten ophalen en deployen.
                    </p>
                    <TipBox type="tip">
                        Gebruik hetzelfde GitHub account als waar je je code hebt opgeslagen.
                    </TipBox>
                </StepCard>

                <StepCard number={4} title="Autoriseer Vercel">
                    <p>
                        GitHub vraagt of Vercel toegang mag hebben tot je repositories.
                        Klik op <strong>Authorize Vercel</strong>.
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>🚀 Je eerste app deployen</h2>

                <StepCard number={1} title="Importeer je GitHub Repository">
                    <p>Na het inloggen:</p>
                    <ol>
                        <li>Klik op <strong>"Add New..."</strong> → <strong>"Project"</strong></li>
                        <li>Je ziet een lijst van je GitHub repositories</li>
                        <li>Klik op <strong>"Import"</strong> naast je project</li>
                    </ol>
                </StepCard>

                <StepCard number={2} title="Configureer de Build">
                    <p>
                        Vercel detecteert meestal automatisch wat voor project je hebt.
                        Controleer de instellingen:
                    </p>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Instelling</th>
                                    <th>Waarde (voor Next.js)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Framework Preset</strong></td>
                                    <td>Next.js (auto-gedetecteerd)</td>
                                </tr>
                                <tr>
                                    <td><strong>Root Directory</strong></td>
                                    <td>./ (of waar je code staat)</td>
                                </tr>
                                <tr>
                                    <td><strong>Build Command</strong></td>
                                    <td><code>npm run build</code> (meestal automatisch)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </StepCard>

                <StepCard number={3} title="Environment Variables toevoegen">
                    <p>
                        Als je app API keys of geheime waarden gebruikt (zoals Supabase credentials):
                    </p>
                    <ol>
                        <li>Klik op <strong>"Environment Variables"</strong></li>
                        <li>Voeg elke variabele toe: <code>NAAM=waarde</code></li>
                    </ol>
                    <TipBox type="danger" title="Belangrijk!">
                        Zet <strong>nooit</strong> API keys direct in je code!
                        Gebruik altijd environment variables.
                    </TipBox>
                </StepCard>

                <StepCard number={4} title="Deploy!">
                    <p>
                        Klik op <strong>"Deploy"</strong> en wacht 1-3 minuten.
                        Je ziet live de voortgang van de build.
                    </p>
                    <p>🎉 <strong>Je app is live!</strong></p>
                </StepCard>

                <Illustration
                    src="/images/vercel-deploy.png"
                    alt="Vercel deployment proces"
                    caption="Van repository selecteren tot 'Deployed!' - het Vercel deployment proces"
                />
            </section>

            <section>
                <h2>🔗 Je Vercel-URL's</h2>
                <p>Na deployment krijg je verschillende URLs:</p>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Type URL</th>
                                <th>Voorbeeld</th>
                                <th>Gebruik</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Productie URL</strong></td>
                                <td><code>jouw-project.vercel.app</code></td>
                                <td>Deel deze met gebruikers</td>
                            </tr>
                            <tr>
                                <td><strong>Deploy URL</strong></td>
                                <td><code>jouw-project-abc123.vercel.app</code></td>
                                <td>Specifieke versie</td>
                            </tr>
                            <tr>
                                <td><strong>Custom domain</strong></td>
                                <td><code>jouw-domein.nl</code></td>
                                <td>Optioneel, eigen domein</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>🔄 Automatische updates</h2>
                <p>Het mooiste aan Vercel: <strong>automatische deployments</strong>!</p>

                <ol>
                    <li>Je wijzigt code op je computer</li>
                    <li>Je pusht naar GitHub</li>
                    <li>Vercel detecteert de wijziging (binnen seconden)</li>
                    <li>Bouwt automatisch een nieuwe versie</li>
                    <li>Zet die live (binnen 1-2 minuten)</li>
                </ol>

                <TipBox type="info">
                    Je hoeft niets te doen - gewoon pushen naar GitHub en je app is bijgewerkt!
                </TipBox>
            </section>

            <section>
                <h2>🔧 Problemen oplossen</h2>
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
                                <td><strong>Build failed</strong></td>
                                <td>Code-fout</td>
                                <td>Check de error logs in Vercel dashboard</td>
                            </tr>
                            <tr>
                                <td><strong>404 error</strong></td>
                                <td>Verkeerde routes</td>
                                <td>Controleer je pagina-structuur</td>
                            </tr>
                            <tr>
                                <td><strong>Missing env vars</strong></td>
                                <td>Niet geconfigureerd</td>
                                <td>Voeg toe in Vercel → Settings → Environment Variables</td>
                            </tr>
                            <tr>
                                <td><strong>App werkt lokaal maar niet online</strong></td>
                                <td>Environment variables</td>
                                <td>Zorg dat alle .env variabelen ook in Vercel staan</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TipBox type="tip" title="Build logs bekijken">
                    Ga naar je project in Vercel → Deployments → Klik op een deployment →
                    Bekijk de logs om te zien wat er mis ging.
                </TipBox>
            </section>

            <section>
                <h2>✅ Samenvatting</h2>
                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je hebt een Vercel account gekoppeld aan GitHub</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt een project importeren en deployen</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je weet hoe environment variables werken</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je begrijpt hoe automatische updates werken</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    Je app staat online! Maar wat als je gegevens wilt opslaan?
                    In het volgende deel leer je Supabase gebruiken voor een database.
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/github"
                prevLabel="GitHub"
                nextHref="/supabase"
                nextLabel="Supabase"
            />
        </>
    );
}
