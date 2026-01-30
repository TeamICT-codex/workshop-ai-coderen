import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';
import Illustration from '@/components/Illustration';

export default function FirebaseStudioPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">🔥</span>
                    <span>Deel 2: Firebase Studio</span>
                </h1>
                <p className="page-subtitle">
                    Bouw je eerste echte applicatie in een online ontwikkelomgeving
                </p>
            </div>

            <section>
                <h2>Wat is Firebase Studio?</h2>
                <p>
                    Firebase Studio is een <strong>online ontwikkelomgeving (IDE)</strong> van Google
                    waar je complete applicaties kunt bouwen met AI-ondersteuning. Het combineert:
                </p>
                <ul>
                    <li>🖥️ <strong>Code-editor</strong> - Waar je code schrijft (of laat schrijven)</li>
                    <li>🤖 <strong>AI-hulp (Gemini)</strong> - Je persoonlijke programmeerassistent</li>
                    <li>👁️ <strong>Live preview</strong> - Direct zien wat je bouwt</li>
                    <li>📁 <strong>Bestandsbeheer</strong> - Al je projectbestanden op één plek</li>
                </ul>

                <TipBox type="tip" title="Waarom Firebase Studio?">
                    Firebase Studio neemt veel technische complexiteit weg. Je hoeft niets te installeren -
                    gewoon openen in je browser en beginnen met bouwen!
                </TipBox>

                <Illustration
                    src="/images/firebase-studio.png"
                    alt="Firebase Studio development environment"
                    caption="De Firebase Studio interface: files, code editor, preview, en AI chat"
                />
            </section>

            <section>
                <h2>🚀 Aan de slag</h2>

                <StepCard number={1} title="Ga naar Firebase Studio">
                    <p>Open je browser en surf naar:</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://firebase.studio">
                            firebase.studio
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Log in met je Google-account">
                    <p>Gebruik hetzelfde Google-account als bij AI Studio.</p>
                </StepCard>

                <StepCard number={3} title="Maak een nieuw project">
                    <p>
                        Klik op <strong>"Create a new app"</strong> of <strong>"New Project"</strong>.
                        Je kunt kiezen om te beginnen met een beschrijving van wat je wilt bouwen.
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>🖥️ De interface begrijpen</h2>
                <p>Firebase Studio heeft vier hoofdonderdelen:</p>

                <div className="card">
                    <CodeBlock language="text">
                        {`┌─────────────────────────────────────────────────────────────┐
│  Firebase Studio                                             │
├─────────────┬───────────────────────────┬───────────────────┤
│             │                           │                   │
│  📁 Files   │     📝 Code Editor        │   👁️ Preview     │
│  (Explorer) │                           │   (Je app)        │
│             │                           │                   │
│             │                           │                   │
├─────────────┴───────────────────────────┴───────────────────┤
│  💬 AI Chat (Gemini)                                        │
│  "Hoe kan ik je helpen?"                                    │
└─────────────────────────────────────────────────────────────┘`}
                    </CodeBlock>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Onderdeel</th>
                                <th>Functie</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Files (Explorer)</strong></td>
                                <td>Hier zie je alle bestanden van je project</td>
                            </tr>
                            <tr>
                                <td><strong>Code Editor</strong></td>
                                <td>Hier wordt de code geschreven (door jou of AI)</td>
                            </tr>
                            <tr>
                                <td><strong>Preview</strong></td>
                                <td>Live weergave van je applicatie</td>
                            </tr>
                            <tr>
                                <td><strong>AI Chat</strong></td>
                                <td>Je persoonlijke assistent die helpt met coderen</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <section>
                <h2>🛠️ Je eerste app bouwen</h2>

                <StepCard number={1} title="Beschrijf wat je wilt maken">
                    <p>In de AI Chat typ je een beschrijving van je app. Bijvoorbeeld:</p>
                    <CodeBlock language="prompt">
                        {`Ik wil een eenvoudige quiz-app maken voor mijn klas over het onderwerp 
"Hoofdsteden van Europa". De app moet:
- 10 vragen tonen over Europese hoofdsteden
- Multiple choice vragen met 4 opties
- Directe feedback geven (goed/fout)
- Een eindscore tonen met een leuke boodschap
- Kleurrijk en modern uitzien`}
                    </CodeBlock>
                </StepCard>

                <StepCard number={2} title="Laat AI de basis bouwen">
                    <p>
                        Klik op verzenden en wacht tot Gemini de code genereert.
                        Je ziet direct:
                    </p>
                    <ul>
                        <li>📁 Bestanden verschijnen in de Explorer</li>
                        <li>📝 Code in de Editor</li>
                        <li>👁️ Je werkende app in de Preview!</li>
                    </ul>
                </StepCard>

                <StepCard number={3} title="Test je app">
                    <p>
                        Bekijk de preview en test of alles werkt zoals verwacht.
                        Beantwoord een paar vragen om te zien of de feedback klopt.
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>🔄 Iteratief ontwikkelen</h2>
                <p>
                    Dit is de kracht van AI-ondersteund coderen: je hoeft niet alles in één keer
                    goed te hebben. Je bouwt <strong>stap voor stap</strong>!
                </p>

                <TipBox type="info" title="Het iteratieproces">
                    <ol style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li>Beschrijf wat je wilt</li>
                        <li>AI genereert code</li>
                        <li>Bekijk het resultaat</li>
                        <li>Niet tevreden? Geef feedback en herhaal!</li>
                    </ol>
                </TipBox>

                <h3>Voorbeelden van iteratie-prompts</h3>

                <p><strong>Design aanpassen:</strong></p>
                <CodeBlock language="prompt">
                    {`Maak de knoppen groter en ronder, en gebruik een blauw-paars kleurenschema`}
                </CodeBlock>

                <p><strong>Functionaliteit toevoegen:</strong></p>
                <CodeBlock language="prompt">
                    {`Voeg een timer toe van 30 seconden per vraag`}
                </CodeBlock>

                <p><strong>Bug fixen:</strong></p>
                <CodeBlock language="prompt">
                    {`De score wordt niet goed bijgehouden. Als ik 3 vragen goed heb, 
toont hij soms 2. Kun je dit fixen?`}
                </CodeBlock>

                <TipBox type="warning" title="Wees geduldig">
                    Soms moet je een paar keer itereren voordat iets perfect werkt.
                    Dat is normaal - ook professionele programmeurs doen dit!
                </TipBox>
            </section>

            <section>
                <h2>💡 Ideeën voor je eerste app</h2>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Vakgebied</th>
                                <th>App-idee</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Taal</td>
                                <td>Spelling-oefeningen, werkwoordvervoegingen trainer</td>
                            </tr>
                            <tr>
                                <td>Wiskunde</td>
                                <td>Breukentrainer, tafelquiz, meetkunde-quiz</td>
                            </tr>
                            <tr>
                                <td>Geschiedenis</td>
                                <td>Tijdlijn-quiz, historische figuren matcher</td>
                            </tr>
                            <tr>
                                <td>Aardrijkskunde</td>
                                <td>Landen en hoofdsteden, topografie oefening</td>
                            </tr>
                            <tr>
                                <td>Muziek</td>
                                <td>Notenlezer, instrument herkenning quiz</td>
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
                        <span>Je kent de Firebase Studio interface</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt een app laten genereren door AI</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je begrijpt het iteratieve ontwikkelproces</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt feedback geven om je app te verbeteren</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    In het volgende deel leer je Antigravity gebruiken voor meer geavanceerde
                    projecten met volledige controle over je code!
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/google-ai-studio"
                prevLabel="Google AI Studio"
                nextHref="/antigravity"
                nextLabel="Antigravity"
            />
        </>
    );
}
