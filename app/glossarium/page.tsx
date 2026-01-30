import TipBox from '@/components/TipBox';
import PageNavigation from '@/components/PageNavigation';

const glossaryTerms = [
    {
        term: 'API',
        explanation: 'Application Programming Interface - een manier waarop verschillende programma\'s met elkaar communiceren. Vergelijk het met een ober in een restaurant: jij (de app) geeft je bestelling door aan de ober (API), die het doorgeeft aan de keuken (server).',
    },
    {
        term: 'Branch',
        explanation: 'Een parallelle versie van je code in Git. Handig om nieuwe functies te testen zonder je hoofdcode te beïnvloeden. Vergelijk het met een kopie van je document om wijzigingen uit te proberen.',
    },
    {
        term: 'Build',
        explanation: 'Het proces waarbij je broncode wordt omgezet naar een werkende applicatie. Zoals een recept (code) omzetten naar een taart (app).',
    },
    {
        term: 'Commit',
        explanation: 'Een opgeslagen momentopname van je code met een beschrijving. Zoals "Ctrl+S" maar dan met een notitie over wat je hebt gewijzigd.',
    },
    {
        term: 'CSS',
        explanation: 'Cascading Style Sheets - de taal die bepaalt hoe je website eruitziet (kleuren, lettertypen, lay-out). HTML is het skelet, CSS is de kleding.',
    },
    {
        term: 'Database',
        explanation: 'Een georganiseerde verzameling van gegevens die je kunt opslaan, doorzoeken en bijwerken. Zoals een digitale kast met mappen vol informatie.',
    },
    {
        term: 'Deploy/Deployment',
        explanation: 'Het proces van je app online zetten zodat anderen hem kunnen gebruiken. Zoals een boek publiceren zodat mensen het kunnen lezen.',
    },
    {
        term: 'Environment Variables',
        explanation: 'Geheime instellingen (zoals wachtwoorden of API-sleutels) die je apart bewaart van je code. Zo komen ze niet per ongeluk openbaar.',
    },
    {
        term: 'Framework',
        explanation: 'Een verzameling voorgebouwde code die je helpt sneller te ontwikkelen. Zoals een kant-en-klaar huisframe waar je alleen de kamers hoeft in te richten.',
    },
    {
        term: 'Frontend',
        explanation: 'Het deel van een app dat gebruikers zien en gebruiken - de knoppen, tekst, afbeeldingen. Het "gezicht" van je applicatie.',
    },
    {
        term: 'Git',
        explanation: 'Een systeem om verschillende versies van je code bij te houden. Zoals "Wijzigingen bijhouden" in Word, maar dan veel krachtiger.',
    },
    {
        term: 'GitHub',
        explanation: 'Een online platform waar je je Git-projecten opslaat en deelt. Zoals Google Drive, maar specifiek voor code.',
    },
    {
        term: 'HTML',
        explanation: 'HyperText Markup Language - de basis structuurtaal van websites. Bepaalt wat er op de pagina staat (tekst, afbeeldingen, links).',
    },
    {
        term: 'IDE',
        explanation: 'Integrated Development Environment - een programma om code te schrijven met handige functies zoals kleuren, autocomplete en foutdetectie. VS Code is een voorbeeld.',
    },
    {
        term: 'JavaScript',
        explanation: 'Een programmeertaal die websites interactief maakt. HTML is de structuur, CSS is de stijl, JavaScript is het gedrag.',
    },
    {
        term: 'Library',
        explanation: 'Een verzameling herbruikbare code die anderen hebben geschreven. Zoals een bibliotheek met boeken die je kunt lenen in plaats van zelf te schrijven.',
    },
    {
        term: 'localhost',
        explanation: 'Je eigen computer als webserver. Als je app draait op localhost:3000, kun je hem bekijken op http://localhost:3000 in je browser.',
    },
    {
        term: 'Node.js',
        explanation: 'Een programma dat JavaScript kan draaien buiten de browser, op je computer of een server. Nodig om moderne webapps lokaal te testen.',
    },
    {
        term: 'npm',
        explanation: 'Node Package Manager - een tool om extra code (packages) te downloaden en te beheren. Zoals een appstore voor programmeerbibliotheken.',
    },
    {
        term: 'Package',
        explanation: 'Een bundel code die je kunt downloaden en gebruiken in je project. Bespaart je het zelf schrijven van veelgebruikte functies.',
    },
    {
        term: 'Prompt',
        explanation: 'De instructie of vraag die je aan een AI geeft. Hoe beter je prompt, hoe beter het resultaat.',
    },
    {
        term: 'Pull',
        explanation: 'Code downloaden van GitHub naar je computer. Het tegenovergestelde van Push.',
    },
    {
        term: 'Push',
        explanation: 'Je lokale code uploaden naar GitHub. Zoals bestanden uploaden naar Google Drive.',
    },
    {
        term: 'Repository (Repo)',
        explanation: 'Een map op GitHub die alle bestanden van je project bevat, inclusief de volledige geschiedenis van wijzigingen.',
    },
    {
        term: 'Responsive',
        explanation: 'Een website die zich automatisch aanpast aan verschillende schermgroottes (telefoon, tablet, computer).',
    },
    {
        term: 'Server',
        explanation: 'Een computer die 24/7 draait en je website of app beschikbaar maakt voor anderen via internet.',
    },
    {
        term: 'Terminal',
        explanation: 'Een tekst-interface om commando\'s te geven aan je computer. Zoals chatten met je computer in plaats van klikken.',
    },
    {
        term: 'URL',
        explanation: 'Uniform Resource Locator - het webadres van een pagina, zoals https://mijn-app.vercel.app',
    },
    {
        term: 'Vercel',
        explanation: 'Een platform dat je website automatisch online zet en up-to-date houdt wanneer je code naar GitHub pusht.',
    },
];

export default function GlossariumPage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">📖</span>
                    <span>Glossarium</span>
                </h1>
                <p className="page-subtitle">
                    Alle technische termen uitgelegd in begrijpelijke taal
                </p>
            </div>

            <section>
                <TipBox type="tip" title="Hoe dit glossarium te gebruiken">
                    Kom je een woord tegen dat je niet begrijpt? Zoek het hier op!
                    Elke term is uitgelegd met een eenvoudige vergelijking uit het dagelijks leven.
                </TipBox>
            </section>

            <section>
                <div className="glossary-list">
                    {glossaryTerms.map((item, index) => (
                        <div key={index} className="glossary-item card">
                            <h3 className="glossary-term">{item.term}</h3>
                            <p className="glossary-explanation">{item.explanation}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section style={{ marginTop: '2rem' }}>
                <TipBox type="info" title="Term niet gevonden?">
                    Mis je een term? De AI-tools kunnen je ook helpen met uitleg.
                    Vraag gewoon: "Leg uit wat [term] betekent in eenvoudige taal."
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/volgende-stappen"
                prevLabel="Volgende stappen"
            />
        </>
    );
}
