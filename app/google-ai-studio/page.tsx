import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';
import Illustration from '@/components/Illustration';

export default function GoogleAIStudioPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">💬</span>
                    <span>Deel 1: Google AI Studio</span>
                </h1>
                <p className="page-subtitle">
                    Leer de basis van AI-prompts en genereer je eerste code
                </p>
            </div>

            <section>
                <h2>Wat is Google AI Studio?</h2>
                <p>
                    Google AI Studio is een <strong>gratis webomgeving</strong> waar je kunt experimenteren
                    met Gemini, Google's krachtige AI-model. Het is de perfecte plek om te leren hoe je met
                    AI communiceert voordat je begint met echte applicaties te bouwen.
                </p>

                <TipBox type="tip" title="Waarom hier beginnen?">
                    Google AI Studio is laagdrempelig, volledig gratis, en vereist enkel een Google-account.
                    Geen installaties, geen configuratie - gewoon inloggen en beginnen!
                </TipBox>

                <Illustration
                    src="/images/google-ai-studio.png"
                    alt="Google AI Studio interface"
                    caption="De Google AI Studio interface: typ je prompt, klik Run, en zie het resultaat"
                />
            </section>

            <section>
                <h2>🎯 Waarom eerst Google AI Studio en daarna Firebase Studio?</h2>

                <p>
                    Je vraagt je misschien af: waarom beginnen we niet direct in Firebase Studio waar we
                    complete apps kunnen bouwen? Er zijn drie belangrijke redenen:
                </p>

                <div className="card">
                    <h4>1. Leer Gemini kennen zonder afleiding</h4>
                    <p>
                        In Google AI Studio werk je <strong>puur met de AI</strong> zonder de complexiteit
                        van een ontwikkelomgeving. Je leert hoe Gemini denkt, hoe je goede prompts schrijft,
                        en hoe je de AI effectief aanstuurt. Deze vaardigheden zijn essentieel voor al het
                        werk dat volgt.
                    </p>
                </div>

                <div className="card">
                    <h4>2. Verken voorbeeldapplicaties en Gemini-functies</h4>
                    <p>
                        Google AI Studio biedt een schat aan <strong>voorbeeldprompts en demo's</strong> die
                        je direct kunt uitproberen:
                    </p>
                    <ul>
                        <li><strong>Prompt gallery</strong> - Honderden voorbeelden van effectieve prompts</li>
                        <li><strong>Verschillende modellen</strong> - Vergelijk Gemini Pro, Flash, en andere varianten</li>
                        <li><strong>Multimodale input</strong> - Experimenteer met afbeeldingen, audio en video</li>
                        <li><strong>Parameterinstellingen</strong> - Begrijp temperatuur, tokens en andere instellingen</li>
                    </ul>
                </div>

                <div className="card">
                    <h4>3. Begrijp de fundamenten voor later</h4>
                    <p>
                        Wanneer je straks in Firebase Studio of Antigravity werkt, zul je dezelfde
                        Gemini-technologie gebruiken. Maar dan is de AI <strong>ingebed in een grotere omgeving</strong>.
                        Door eerst de pure AI-interactie te begrijpen, kun je later beter inschatten
                        wat de AI wel en niet kan, en hoe je effectief samenwerkt.
                    </p>
                </div>

                <TipBox type="info" title="Vergelijking">
                    <p style={{ marginBottom: 0 }}>
                        <strong>Google AI Studio</strong> = Leren autorijden op een leeg parkeerterrein<br />
                        <strong>Firebase Studio</strong> = Rijden in het verkeer met navigatie en hulpsystemen<br /><br />
                        Beide zijn waardevol, maar de volgorde maakt het leerproces veel soepeler!
                    </p>
                </TipBox>
            </section>

            <section>
                <h2>🚀 Aan de slag</h2>

                <StepCard number={1} title="Ga naar Google AI Studio">
                    <p>Open je browser en surf naar:</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://aistudio.google.com">
                            aistudio.google.com
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Log in met je Google-account">
                    <p>
                        Klik op "Sign in" en gebruik je Google-account (Gmail).
                        Als je nog geen account hebt, kun je er gratis een aanmaken.
                    </p>
                    <TipBox type="info">
                        Een school Google Workspace-account werkt ook!
                    </TipBox>
                </StepCard>

                <StepCard number={3} title="Verken de interface">
                    <p>
                        Neem even de tijd om de interface te verkennen:
                    </p>
                    <ul>
                        <li><strong>Prompt-venster</strong> - Hier typ je je instructies</li>
                        <li><strong>Model-selectie</strong> - Kies tussen verschillende Gemini-versies</li>
                        <li><strong>Prompt gallery</strong> - Bekijk voorbeeldprompts voor inspiratie</li>
                        <li><strong>Instellingen</strong> - Pas parameters aan zoals temperatuur</li>
                    </ul>
                </StepCard>
            </section>

            <section>
                <h2>📝 Je eerste prompt</h2>
                <p>
                    Een <strong>prompt</strong> is de instructie of vraag die je aan de AI stelt.
                    Hoe duidelijker je prompt, hoe beter het resultaat!
                </p>

                <h3>Oefening 1: eenvoudige uitleg vragen</h3>
                <p>Typ het volgende in Google AI Studio:</p>
                <CodeBlock language="prompt">
                    {`Leg uit wat HTML is in 3 zinnen, geschikt voor iemand zonder technische achtergrond.`}
                </CodeBlock>
                <p>Druk op Enter of klik op de verstuurknop. Je krijgt een heldere uitleg terug!</p>

                <h3>Oefening 2: je eerste code genereren</h3>
                <p>Nu gaan we daadwerkelijk code laten maken:</p>
                <CodeBlock language="prompt">
                    {`Schrijf een eenvoudige HTML-pagina met:
- Een titel "Welkom op mijn website" 
- Een paragraaf met de tekst "Dit is mijn eerste webpagina!"
- Maak de achtergrond lichtblauw`}
                </CodeBlock>

                <TipBox type="tip" title="Kopieer de code">
                    Je kunt de gegenereerde code direct kopiëren door op het kopieer-icoontje
                    te klikken dat verschijnt wanneer je over het codeblok hovert.
                </TipBox>
            </section>

            <section>
                <h2>🎯 De CRISP-methode voor prompts</h2>
                <p>Om betere resultaten te krijgen, gebruik je de CRISP-methode:</p>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Letter</th>
                                <th>Betekenis</th>
                                <th>Voorbeeld</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>C</strong></td>
                                <td>Context</td>
                                <td>"Ik ben een leerkracht basisonderwijs..."</td>
                            </tr>
                            <tr>
                                <td><strong>R</strong></td>
                                <td>Rol</td>
                                <td>"Gedraag je als een ervaren webontwikkelaar..."</td>
                            </tr>
                            <tr>
                                <td><strong>I</strong></td>
                                <td>Instructie</td>
                                <td>"Maak een webpagina die..."</td>
                            </tr>
                            <tr>
                                <td><strong>S</strong></td>
                                <td>Specificaties</td>
                                <td>"Gebruik HTML en CSS, mobielvriendelijk..."</td>
                            </tr>
                            <tr>
                                <td><strong>P</strong></td>
                                <td>Patroon/voorbeeld</td>
                                <td>"De stijl moet lijken op..."</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h3>Voorbeeld: complete CRISP-prompt</h3>
                <CodeBlock language="prompt">
                    {`Context: Ik ben een leerkracht die rekenspelletjes wil maken voor mijn klas.

Rol: Je bent een behulpzame webontwikkelaar die eenvoudige, werkende code schrijft.

Instructie: Maak een webpagina met een tafeltoets-oefening.

Specificaties: 
- Toon 10 willekeurige tafelsommen (tafels van 1-10)
- Laat de leerling het antwoord invoeren
- Geef directe feedback of het goed of fout is
- Toon aan het einde de score

Stijl: Kleurrijk en kindvriendelijk met grote knoppen.`}
                </CodeBlock>

                <TipBox type="warning" title="Belangrijke tip">
                    Wees specifiek! "Maak een quiz" geeft minder goede resultaten dan
                    "Maak een quiz met 10 meerkeuzevragen over Europese hoofdsteden met directe feedback".
                </TipBox>
            </section>

            <section>
                <h2>🔍 Verken de Gemini-functies</h2>
                <p>
                    Voordat je naar Firebase Studio gaat, experimenteer met deze Gemini-mogelijkheden:
                </p>

                <div className="card">
                    <h4>Multimodale input</h4>
                    <p>
                        Upload een afbeelding en vraag Gemini om er iets mee te doen:
                    </p>
                    <CodeBlock language="prompt">
                        {`Analyseer deze afbeelding en schrijf een HTML-pagina die dit 
huiswerk-rooster nabootst als interactieve webpagina.`}
                    </CodeBlock>
                </div>

                <div className="card">
                    <h4>Systeeminstructies</h4>
                    <p>
                        Stel een "systeem-instructie" in die voor elke prompt geldt:
                    </p>
                    <CodeBlock language="prompt">
                        {`Je bent een ervaren webontwikkelaar die gespecialiseerd is in 
educatieve applicaties voor het basisonderwijs. Je schrijft altijd 
eenvoudige, goed gedocumenteerde code met uitleg in het Nederlands.`}
                    </CodeBlock>
                </div>

                <div className="card">
                    <h4>Prompt gallery verkennen</h4>
                    <p>
                        Klik op "Prompt gallery" in de zijbalk en bekijk voorbeelden in categorieën zoals:
                    </p>
                    <ul>
                        <li><strong>Code</strong> - Codevoorbeelden en debugging</li>
                        <li><strong>Creative</strong> - Verhalen en creatief schrijven</li>
                        <li><strong>Data</strong> - Analyse en transformatie</li>
                    </ul>
                </div>
            </section>

            <section>
                <h2>🧪 Test je code lokaal</h2>
                <p>Wil je de gegenereerde code uitproberen? Dat kan heel eenvoudig:</p>

                <StepCard number={1} title="Open Kladblok">
                    <p>
                        Op Windows: druk <kbd>Windows</kbd> + <kbd>R</kbd>, typ <code>notepad</code>,
                        en druk Enter.
                    </p>
                </StepCard>

                <StepCard number={2} title="Plak de code">
                    <p>Kopieer de HTML-code uit AI Studio en plak deze in Kladblok.</p>
                </StepCard>

                <StepCard number={3} title="Opslaan als HTML">
                    <p>
                        Klik op <strong>Bestand → Opslaan als</strong>.
                        Kies als bestandsnaam <code>mijnpagina.html</code>
                        (let op: .html, niet .txt!).
                    </p>
                    <TipBox type="info">
                        Kies bij "Opslaan als type" voor "Alle bestanden (*.*)" om te voorkomen dat
                        Windows er .txt achter zet.
                    </TipBox>
                </StepCard>

                <StepCard number={4} title="Open in browser">
                    <p>
                        Dubbelklik op het opgeslagen bestand. Het opent automatisch in je browser
                        en je ziet je werkende webpagina! 🎉
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>✅ Samenvatting</h2>
                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je hebt toegang tot Google AI Studio</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je weet wat een prompt is en hoe je er een schrijft</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kent de CRISP-methode voor betere prompts</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je hebt de Gemini-functies en prompt gallery verkend</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt gegenereerde code lokaal testen</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    Nu je de basis van AI-prompts beheerst en Gemini hebt leren kennen,
                    gaan we in Firebase Studio complete applicaties bouwen met een echte
                    ontwikkelomgeving en live preview!
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/"
                prevLabel="Start"
                nextHref="/firebase-studio"
                nextLabel="Firebase Studio"
            />
        </>
    );
}
