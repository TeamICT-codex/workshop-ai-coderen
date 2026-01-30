import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';
import Illustration from '@/components/Illustration';

export default function GitHubPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">📦</span>
                    <span>Deel 4: GitHub</span>
                </h1>
                <p className="page-subtitle">
                    Je code veilig opslaan en delen met de wereld
                </p>
            </div>

            <section>
                <h2>Waarom GitHub?</h2>
                <TipBox type="danger" title="GitHub is essentieel om drie redenen">
                    <ol style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li><strong>Backup</strong> - Je code staat veilig in de cloud</li>
                        <li><strong>Versiebeheer</strong> - Je kunt altijd terug naar eerdere versies</li>
                        <li><strong>Deployment</strong> - Vercel haalt je code automatisch uit GitHub</li>
                    </ol>
                </TipBox>

                <div className="card">
                    <h4>De Flow: Van Code naar Online</h4>
                    <CodeBlock language="text">
                        {`💻 Jouw Computer  →  📦 GitHub  →  🌐 Vercel  →  👥 Gebruikers
    (code)           (opslag)      (hosting)     (je app)`}
                    </CodeBlock>
                </div>
            </section>

            <section>
                <h2>🚀 GitHub-account aanmaken</h2>

                <StepCard number={1} title="Ga naar GitHub">
                    <p>Open je browser en surf naar:</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://github.com">
                            github.com
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Klik op Sign up">
                    <p>Je vindt deze knop rechtsboven op de pagina.</p>
                </StepCard>

                <StepCard number={3} title="Vul je gegevens in">
                    <ul>
                        <li><strong>E-mailadres</strong> - Gebruik een e-mail waar je toegang toe hebt</li>
                        <li><strong>Wachtwoord</strong> - Minstens 15 tekens, of 8 met een nummer + kleine letter</li>
                        <li><strong>Gebruikersnaam</strong> - Dit wordt onderdeel van je URLs!</li>
                    </ul>
                    <TipBox type="tip" title="Kies je gebruikersnaam slim!">
                        Je apps krijgen URLs zoals <code>github.com/jouwnaam/jouw-app</code>.
                        Kies iets professioneels en makkelijk te onthouden.
                    </TipBox>
                </StepCard>

                <StepCard number={4} title="Verifieer je e-mail">
                    <p>Check je inbox en klik op de verificatielink die GitHub stuurt.</p>
                </StepCard>
            </section>

            <section>
                <h2>📁 Je eerste repository aanmaken</h2>
                <p>
                    Een <strong>repository</strong> (of "repo") is een map voor je project op GitHub.
                    Elk project krijgt zijn eigen repository.
                </p>

                <Illustration
                    src="/images/github-new-repo.png"
                    alt="GitHub nieuwe repository aanmaken"
                    caption="Het formulier om een nieuwe repository aan te maken op GitHub"
                />

                <StepCard number={1} title="Klik op het + icoon">
                    <p>Rechtsboven in GitHub, naast je profielfoto, zie je een <strong>+</strong> icoon.</p>
                </StepCard>

                <StepCard number={2} title="Kies New repository">
                    <p>In het dropdown menu, klik op "New repository".</p>
                </StepCard>

                <StepCard number={3} title="Vul de details in">
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Veld</th>
                                    <th>Wat invullen</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Repository name</strong></td>
                                    <td><code>mijn-eerste-app</code> (geen spaties, gebruik streepjes)</td>
                                </tr>
                                <tr>
                                    <td><strong>Description</strong></td>
                                    <td>Korte beschrijving van je project (optioneel)</td>
                                </tr>
                                <tr>
                                    <td><strong>Public / Private</strong></td>
                                    <td>Kies <strong>Public</strong> voor gratis hosting via Vercel</td>
                                </tr>
                                <tr>
                                    <td><strong>Add a README file</strong></td>
                                    <td>✅ Aanvinken</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </StepCard>

                <StepCard number={4} title="Klik op Create repository">
                    <p>
                        🎉 Je repository is aangemaakt! Je hebt nu een URL zoals:
                        <code>github.com/jouwnaam/mijn-eerste-app</code>
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>📤 Code uploaden naar GitHub</h2>
                <p>Er zijn twee manieren om je code naar GitHub te krijgen:</p>

                <h3>Optie A: Via de website (voor beginners)</h3>
                <StepCard number={1} title="Open je repository">
                    <p>Ga naar je repository pagina op GitHub.</p>
                </StepCard>

                <StepCard number={2} title="Klik op Add file → Upload files">
                    <p>Je vindt deze knop boven je bestandenlijst.</p>
                </StepCard>

                <StepCard number={3} title="Sleep je bestanden">
                    <p>
                        Sleep alle bestanden van je project naar het upload-venster,
                        of klik op "choose your files" om ze te selecteren.
                    </p>
                    <TipBox type="warning">
                        Upload NIET de <code>node_modules</code> map - die is te groot en niet nodig!
                    </TipBox>
                </StepCard>

                <StepCard number={4} title="Commit je wijzigingen">
                    <p>
                        Onderaan zie je "Commit changes". Vul een korte beschrijving in
                        (bijv. "Eerste versie van mijn app") en klik op <strong>Commit changes</strong>.
                    </p>
                </StepCard>

                <h3>Optie B: Via Antigravity (aanbevolen)</h3>
                <p>In Antigravity kun je simpelweg vragen:</p>
                <CodeBlock language="prompt">
                    {`Push deze code naar mijn GitHub repository jouwnaam/mijn-eerste-app`}
                </CodeBlock>
                <p>Antigravity begeleidt je door het hele proces!</p>
            </section>

            <section>
                <h2>📚 GitHub-begrippen uitgelegd</h2>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Term</th>
                                <th>Betekenis</th>
                                <th>Voorbeeld</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Repository</strong></td>
                                <td>Map voor je project</td>
                                <td><code>mijn-quiz-app</code></td>
                            </tr>
                            <tr>
                                <td><strong>Commit</strong></td>
                                <td>Opgeslagen wijziging met beschrijving</td>
                                <td>"Timer toegevoegd"</td>
                            </tr>
                            <tr>
                                <td><strong>Push</strong></td>
                                <td>Code uploaden naar GitHub</td>
                                <td>Lokaal → Cloud</td>
                            </tr>
                            <tr>
                                <td><strong>Pull</strong></td>
                                <td>Code downloaden van GitHub</td>
                                <td>Cloud → Lokaal</td>
                            </tr>
                            <tr>
                                <td><strong>Branch</strong></td>
                                <td>Parallelle versie voor experimenten</td>
                                <td><code>nieuwe-feature</code></td>
                            </tr>
                            <tr>
                                <td><strong>Main</strong></td>
                                <td>Hoofdversie van je code</td>
                                <td>Productieversie</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>✅ Samenvatting</h2>
                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je hebt een GitHub account</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt een repository aanmaken</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt code uploaden naar GitHub</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kent de basis GitHub-begrippen</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    Je code staat nu veilig op GitHub. In het volgende deel leer je hoe je
                    met Vercel je app in één klik online zet!
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/antigravity"
                prevLabel="Antigravity"
                nextHref="/vercel"
                nextLabel="Vercel"
            />
        </>
    );
}
