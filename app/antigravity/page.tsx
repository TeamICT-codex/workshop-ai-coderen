import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';

export default function AntigravityPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">🚀</span>
                    <span>Deel 3: Antigravity</span>
                </h1>
                <p className="page-subtitle">
                    Professioneel ontwikkelen met een AI-assistent in Visual Studio Code
                </p>
            </div>

            <section>
                <h2>Wat is Antigravity?</h2>
                <p>
                    Antigravity is een <strong>geavanceerde AI-coding assistent</strong> die direct
                    in Visual Studio Code werkt. Het is de volgende stap voor wie:
                </p>
                <ul>
                    <li>🎛️ Meer controle wil over de code</li>
                    <li>🏗️ Complexere projecten wil bouwen</li>
                    <li>💻 Lokaal wil ontwikkelen (op je eigen computer)</li>
                    <li>📦 Bestaande projecten wil uitbreiden</li>
                </ul>

                <TipBox type="info">
                    Antigravity werkt als een virtuele mede-programmeur die naast je zit
                    en helpt met elke stap van het ontwikkelproces.
                </TipBox>
            </section>

            <section>
                <h2>🤔 Wanneer overstappen?</h2>
                <p>Wanneer kies je voor Firebase Studio en wanneer voor Antigravity?</p>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Situatie</th>
                                <th>Firebase Studio</th>
                                <th>Antigravity</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Eenvoudige apps</td>
                                <td>✅ Ideaal</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>Snel prototype maken</td>
                                <td>✅ Ideaal</td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>Complexe logica nodig</td>
                                <td></td>
                                <td>✅ Beter</td>
                            </tr>
                            <tr>
                                <td>Database integratie</td>
                                <td></td>
                                <td>✅ Beter</td>
                            </tr>
                            <tr>
                                <td>Bestaand project uitbreiden</td>
                                <td></td>
                                <td>✅ Beter</td>
                            </tr>
                            <tr>
                                <td>Volledige controle nodig</td>
                                <td></td>
                                <td>✅ Beter</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>🛠️ Installatie</h2>
                <p>Om Antigravity te gebruiken heb je drie dingen nodig:</p>

                <StepCard number={1} title="Installeer Visual Studio Code">
                    <p>Visual Studio Code is een gratis, krachtige code-editor van Microsoft.</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://code.visualstudio.com">
                            Download Visual Studio Code
                        </ExternalLink>
                    </p>
                    <TipBox type="info">
                        Tijdens installatie: vink aan "Add to PATH" en "Add 'Open with Code' to context menu"
                    </TipBox>
                </StepCard>

                <StepCard number={2} title="Installeer Node.js">
                    <p>Node.js is nodig om webapplicaties te draaien op je computer.</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://nodejs.org">
                            Download Node.js (LTS versie)
                        </ExternalLink>
                    </p>
                    <TipBox type="tip">
                        Kies altijd de <strong>LTS</strong> versie - die is het meest stabiel.
                    </TipBox>
                </StepCard>

                <StepCard number={3} title="Installeer de Antigravity extensie">
                    <p>Open Visual Studio Code en:</p>
                    <ol>
                        <li>Klik links op het <strong>Extensions</strong> icoon (of druk <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>X</kbd>)</li>
                        <li>Zoek naar "Antigravity"</li>
                        <li>Klik op <strong>Install</strong></li>
                        <li>Herstart VS Code</li>
                    </ol>
                </StepCard>
            </section>

            <section>
                <h2>💬 Werken met Antigravity</h2>
                <p>
                    Net als in Firebase Studio, communiceer je met Antigravity in natuurlijke taal.
                    Open de chat en beschrijf wat je wilt:
                </p>

                <CodeBlock language="prompt">
                    {`Ik wil een klassenlijst-app bouwen waar ik:
- Leerlingen kan toevoegen met naam en klas
- Leerlingen kan bewerken en verwijderen
- De lijst kan filteren op klas
- De gegevens worden opgeslagen (blijven bewaard na herladen)`}
                </CodeBlock>

                <h3>Wat kan Antigravity?</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Feature</th>
                                <th>Beschrijving</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Code generatie</strong></td>
                                <td>Schrijft complete bestanden voor je</td>
                            </tr>
                            <tr>
                                <td><strong>Code uitleg</strong></td>
                                <td>Legt uit wat bestaande code doet</td>
                            </tr>
                            <tr>
                                <td><strong>Debugging</strong></td>
                                <td>Helpt bij het oplossen van fouten</td>
                            </tr>
                            <tr>
                                <td><strong>Refactoring</strong></td>
                                <td>Verbetert en optimaliseert bestaande code</td>
                            </tr>
                            <tr>
                                <td><strong>Documentatie</strong></td>
                                <td>Schrijft uitleg en commentaar bij je code</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>📋 Best practices</h2>

                <h3>1. Begin met een duidelijke beschrijving</h3>
                <CodeBlock language="prompt">
                    {`Ik wil een [type app] maken die [hoofdfunctie]. 
De doelgroep is [gebruikers]. 
Het moet er [stijl] uitzien.`}
                </CodeBlock>

                <h3>2. Werk in kleine stappen</h3>
                <p>Vraag niet alles tegelijk, maar bouw feature voor feature.</p>
                <CodeBlock language="prompt">
                    {`Voeg nu een zoekfunctie toe waarmee ik leerlingen kan zoeken op naam`}
                </CodeBlock>

                <h3>3. Test regelmatig</h3>
                <CodeBlock language="prompt">
                    {`Start de applicatie zodat ik kan testen`}
                </CodeBlock>

                <h3>4. Vraag om uitleg</h3>
                <CodeBlock language="prompt">
                    {`Leg uit wat dit stuk code doet en waarom je deze aanpak hebt gekozen`}
                </CodeBlock>

                <TipBox type="warning">
                    Antigravity maakt wijzigingen aan je bestanden. Gebruik altijd versiebeheer
                    (zoals Git/GitHub) zodat je terug kunt naar een eerdere versie.
                </TipBox>
            </section>

            <section>
                <h2>✅ Samenvatting</h2>
                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je weet wanneer je Firebase Studio vs Antigravity moet gebruiken</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je hebt VS Code en Node.js geïnstalleerd</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je weet hoe je met Antigravity communiceert</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kent de best practices voor effectief ontwikkelen</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    Nu je kunt coderen, is het tijd om je code veilig op te slaan met GitHub.
                    Dit is essentieel voor backup én voor het later publiceren van je app!
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/firebase-studio"
                prevLabel="Firebase Studio"
                nextHref="/github"
                nextLabel="GitHub"
            />
        </>
    );
}
