import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import PageNavigation from '@/components/PageNavigation';

const projects = [
    {
        id: 1,
        title: 'Tafeltrainer',
        level: 'Beginner',
        time: '30 min',
        subject: 'Wiskunde',
        description: 'Een interactieve quiz om tafels van vermenigvuldiging te oefenen met directe feedback en score.',
        prompt: `Maak een tafeltrainer webapp met de volgende kenmerken:

FUNCTIONALITEIT:
- Keuzemenu om een specifieke tafel te oefenen (1-12) of alle tafels door elkaar
- 10 willekeurige sommen per ronde
- Invoerveld voor het antwoord met grote cijfertoetsen (touchscreen-vriendelijk)
- Directe feedback: groen vinkje bij goed, rood kruisje bij fout met het juiste antwoord
- Timer per vraag (optioneel aan/uit te zetten)
- Eindscore met sterren (1-3 sterren gebaseerd op score)
- "Opnieuw proberen" knop

DESIGN:
- Kleurrijk en kindvriendelijk
- Grote, duidelijke knoppen
- Vrolijke animaties bij goed antwoord
- Responsive voor tablet en computer

TECHNISCH:
- Maak het met HTML, CSS en JavaScript in één bestand
- Geen externe libraries nodig`,
    },
    {
        id: 2,
        title: 'Woordenschat trainer',
        level: 'Beginner',
        time: '45 min',
        subject: 'Taal',
        description: 'Digitale flashcards om woordenschat te oefenen in willekeurige volgorde.',
        prompt: `Maak een woordenschat trainer (flashcard app) met:

FUNCTIONALITEIT:
- Een lijst van 20 woorden met definities (hardcoded of invoerbaar)
- Toon het woord, gebruiker kan klikken om definitie te zien
- "Weet ik" en "Nog oefenen" knoppen
- Woorden die je nog moet oefenen komen vaker terug
- Voortgangsbalk die toont hoeveel woorden je kent
- Shuffle functie voor willekeurige volgorde
- "Reset" om opnieuw te beginnen

VOORBEELDWOORDEN (Nederlands):
1. Adequate - voldoende, geschikt
2. Prominent - opvallend, vooraanstaand
3. Essentieel - noodzakelijk, onmisbaar
(voeg er nog 17 toe geschikt voor groep 7-8)

DESIGN:
- Kaart-flip animatie
- Strakke, moderne look
- Goed leesbare letters
- Werkt op telefoon en computer`,
    },
    {
        id: 3,
        title: 'Hoofdsteden quiz',
        level: 'Beginner',
        time: '30 min',
        subject: 'Aardrijkskunde',
        description: 'Multiple choice quiz over Europese landen en hun hoofdsteden.',
        prompt: `Maak een hoofdsteden quiz over Europa:

FUNCTIONALITEIT:
- 15 vragen over Europese hoofdsteden
- Multiple choice met 4 opties per vraag
- Mix van "Wat is de hoofdstad van [land]?" en "Van welk land is [stad] de hoofdstad?"
- Directe feedback na elk antwoord
- Uitleg bij fout antwoord (bijv. "De hoofdstad van België is Brussel, niet Antwerpen")
- Scorebord aan het einde
- Timer per vraag (15 seconden)
- Mogelijkheid om opnieuw te spelen met andere vragen

LANDEN (gebruik minimaal):
België, Nederland, Frankrijk, Duitsland, Spanje, Italië, Portugal, 
Griekenland, Polen, Zweden, Noorwegen, Denemarken, Oostenrijk, Zwitserland, Tsjechië

DESIGN:
- Landkaart van Europa als achtergrond (subtiel)
- Vlaggen bij de landen
- Feestelijke animatie bij perfect score`,
    },
    {
        id: 4,
        title: 'Digitale timer',
        level: 'Beginner',
        time: '20 min',
        subject: 'Klasmanagement',
        description: 'Een zichtbare countdown timer voor klasactiviteiten met alarm.',
        prompt: `Maak een klassentimer met:

FUNCTIONALITEIT:
- Vooringestelde tijden: 1 min, 2 min, 5 min, 10 min, 15 min, 30 min
- Mogelijkheid om custom tijd in te voeren
- Grote, goed leesbare cijfers (zichtbaar van achter in de klas)
- Start, pauze en reset knoppen
- Geluidssignaal wanneer tijd om is (met mute optie)
- Visuele waarschuwing bij laatste 10 seconden (knipperend of kleurverandering)
- Fullscreen modus

DESIGN:
- Minimalistisch, geen afleiding
- Keuze uit 3 kleurthema's (licht, donker, vrolijk)
- Super grote cijfers die het scherm vullen
- Progressiebalk of cirkel die afloopt`,
    },
    {
        id: 5,
        title: 'Leeslog bijhouder',
        level: 'Gemiddeld',
        time: '60 min',
        subject: 'Taal',
        description: 'App waar leerlingen hun gelezen boeken kunnen bijhouden met sterren en recensies.',
        prompt: `Maak een leeslog app met:

FUNCTIONALITEIT:
- Boek toevoegen: titel, auteur, aantal pagina's
- Sterren-rating (1-5 sterren)
- Korte recensie schrijven
- Status: "Aan het lezen", "Uitgelezen", "Wil ik lezen"
- Overzicht van alle boeken met filter op status
- Totaal aantal gelezen pagina's en boeken
- Leesdoel instellen (bijv. 10 boeken per maand)
- Voortgang naar leesdoel tonen

DATA OPSLAG:
- Sla op in localStorage zodat data blijft na herladen
- Export naar tekstbestand optie

DESIGN:
- Boekenplank visualisatie
- Vrolijke kleuren
- Animatie wanneer boek wordt toegevoegd`,
    },
    {
        id: 6,
        title: 'Klas-stemtool',
        level: 'Gemiddeld',
        time: '45 min',
        subject: 'Klasmanagement',
        description: 'Anonieme stemapplicatie voor de klas om snel polls te houden.',
        prompt: `Maak een stemtool voor in de klas:

FUNCTIONALITEIT:
- Leerkracht-modus om vragen aan te maken
- 2-6 antwoordopties per vraag
- QR-code of korte code om te delen
- Leerlingen kunnen anoniem stemmen (geen login nodig)
- Real-time resultaten (grafiek)
- Resultaten verbergen/tonen (voor de reveal)
- Meerdere rondes mogelijk
- Reset voor nieuwe vraag

TYPES VRAGEN:
- Multiple choice
- Ja/Nee
- Schaal 1-5 (eens/oneens)
- Emoji reacties

DESIGN:
- Grote knoppen voor touchscreens
- Duidelijke grafieken (staafdiagram)
- Responsief voor alle apparaten`,
    },
    {
        id: 7,
        title: 'Werkwoord vervoeger',
        level: 'Gemiddeld',
        time: '60 min',
        subject: 'Taal',
        description: 'Oefentool voor Nederlandse of Franse werkwoordvervoegingen.',
        prompt: `Maak een werkwoord vervoegingstrainer voor Nederlands:

FUNCTIONALITEIT:
- Toon een werkwoord in infinitief (bijv. "lopen")
- Vraag om vervoeging in specifieke tijd en persoon
- Tijden: tegenwoordige tijd, verleden tijd, voltooid deelwoord
- Personen: ik, jij, hij/zij, wij, jullie, zij
- Directe feedback met uitleg van de regel
- Categorie: regelmatige/onregelmatige werkwoorden
- Score bijhouden per categorie
- Moeilijkheidsgraad selecteren

WERKWOORDEN (minimaal 30):
- 15 regelmatige: werken, fietsen, praten, luisteren, etc.
- 15 onregelmatige: zijn, hebben, gaan, komen, doen, etc.

DESIGN:
- Kleurcodering per tijd (groen=heden, blauw=verleden, paars=voltooid)
- Overzichtelijke tabel met alle vervoegingen als hulp`,
    },
    {
        id: 8,
        title: 'Geschiedenis tijdlijn',
        level: 'Gevorderd',
        time: '90 min',
        subject: 'Geschiedenis',
        description: 'Interactieve tijdlijn met belangrijke historische gebeurtenissen.',
        prompt: `Maak een interactieve geschiedenis tijdlijn:

FUNCTIONALITEIT:
- Visuele horizontale tijdlijn die je kunt scrollen
- Minimum 20 gebeurtenissen met datum, titel, korte beschrijving
- Klik op gebeurtenis voor meer details en afbeelding
- Filter op periode of thema
- Quiz-modus: plaats gebeurtenissen in de juiste volgorde
- Zoekmogelijkheid

PERIODES:
- Oudheid (tot 500)
- Middeleeuwen (500-1500)
- Nieuwe tijd (1500-1800)
- Moderne tijd (1800-heden)

THEMA'S:
- Nederlandse/Belgische geschiedenis
- Wereldoorlogen
- Uitvindingen
- Ontdekkingsreizen

DESIGN:
- Visueel aantrekkelijke tijdlijn met iconen
- Inzoomen mogelijk
- Afbeeldingen bij belangrijke gebeurtenissen`,
    },
];

export default function ProjectenPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">💡</span>
                    <span>Kant-en-klare projecten</span>
                </h1>
                <p className="page-subtitle">
                    Direct te gebruiken prompts om educatieve apps te bouwen
                </p>
            </div>

            <section>
                <TipBox type="tip" title="Hoe te gebruiken">
                    <ol style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li>Kies een project dat bij je les past</li>
                        <li>Kopieer de prompt</li>
                        <li>Plak in Firebase Studio of Antigravity</li>
                        <li>Pas aan naar je eigen wensen</li>
                    </ol>
                </TipBox>
            </section>

            <section>
                <h2>🎓 Beschikbare projecten</h2>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card card">
                            <div className="project-header">
                                <h3>{project.title}</h3>
                                <div className="project-meta">
                                    <span className={`project-level level-${project.level.toLowerCase()}`}>
                                        {project.level}
                                    </span>
                                    <span className="project-time">⏱️ {project.time}</span>
                                    <span className="project-subject">📚 {project.subject}</span>
                                </div>
                            </div>

                            <p className="project-description">{project.description}</p>

                            <details className="project-prompt">
                                <summary>📋 Bekijk de prompt</summary>
                                <CodeBlock language="prompt">
                                    {project.prompt}
                                </CodeBlock>
                            </details>
                        </div>
                    ))}
                </div>
            </section>

            <section style={{ marginTop: '3rem' }}>
                <TipBox type="info" title="Eigen idee?">
                    <p>
                        Gebruik deze projecten als inspiratie! Je kunt de AI ook vragen om een
                        volledig nieuw project te maken. Beschrijf gewoon wat je nodig hebt voor je les.
                    </p>
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/volgende-stappen"
                prevLabel="Volgende stappen"
                nextHref="/glossarium"
                nextLabel="Glossarium"
            />
        </>
    );
}
