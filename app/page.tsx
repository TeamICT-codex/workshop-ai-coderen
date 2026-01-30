import Link from 'next/link';
import TipBox from '@/components/TipBox';

export default function HomePage() {
  const journeyItems = [
    { icon: '💬', title: 'Google AI Studio', desc: 'AI leren kennen' },
    { icon: '🔥', title: 'Firebase Studio', desc: 'Eerste app bouwen' },
    { icon: '🚀', title: 'Antigravity', desc: 'Professioneel coderen' },
    { icon: '📦', title: 'GitHub', desc: 'Code opslaan' },
    { icon: '🌐', title: 'Vercel', desc: 'Online publiceren' },
    { icon: '🗄️', title: 'Supabase', desc: 'Database toevoegen' },
  ];

  const learningGoals = [
    'Effectief communiceren met AI voor codegeneratie',
    'Een webapplicatie bouwen zonder programmeervoorkennis',
    'Je code beheren met GitHub',
    'Je applicatie publiceren via Vercel',
    'Een database opzetten met Supabase',
    'Je werk delen met collega\'s en leerlingen',
  ];

  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <h1>🎓 Workshop: AI-ondersteund coderen</h1>
        <p>
          Leer stap voor stap hoe je met AI-hulp applicaties bouwt, publiceert en deelt.
          Geen programmeerervaring nodig!
        </p>
        <Link href="/google-ai-studio" className="btn btn-primary btn-lg">
          <span>Start de workshop</span>
          <span className="btn-icon">→</span>
        </Link>
      </div>

      {/* Target Audience */}
      <section>
        <TipBox type="info" title="Voor wie is deze workshop?">
          <p style={{ marginBottom: 0 }}>
            Leerkrachten, ict-coördinatoren, en iedereen die geïnteresseerd is in digitale didactiek
            en voor het eerst wil leren coderen met AI-ondersteuning.
          </p>
        </TipBox>
      </section>

      {/* Learning Journey */}
      <section>
        <h2>📍 Je leerreis</h2>
        <p>In deze workshop doorloop je 6 fases om van idee naar gepubliceerde applicatie te gaan:</p>
        <div className="journey-grid">
          {journeyItems.map((item, index) => (
            <div key={index} className="journey-item">
              <div className="journey-icon">{item.icon}</div>
              <div className="journey-title">{item.title}</div>
              <div className="journey-desc">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Goals */}
      <section>
        <h2>🎯 Wat leer je?</h2>
        <p>Na afloop van deze workshop kun je:</p>
        <ul className="goals-list">
          {learningGoals.map((goal, index) => (
            <li key={index}>{goal}</li>
          ))}
        </ul>
      </section>

      {/* Time Estimate */}
      <section>
        <div className="card">
          <h3>⏱️ Tijdsinschatting</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Onderdeel</th>
                  <th>Duur</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Google AI Studio (deel 1)</td>
                  <td>30 min</td>
                </tr>
                <tr>
                  <td>Firebase Studio (deel 2)</td>
                  <td>45 min</td>
                </tr>
                <tr>
                  <td>Antigravity (deel 3)</td>
                  <td>30 min</td>
                </tr>
                <tr>
                  <td>GitHub (deel 4)</td>
                  <td>30 min</td>
                </tr>
                <tr>
                  <td>Vercel (deel 5)</td>
                  <td>20 min</td>
                </tr>
                <tr>
                  <td>Supabase (deel 6)</td>
                  <td>45 min</td>
                </tr>
                <tr>
                  <td>Publiceren en delen (deel 7)</td>
                  <td>15 min</td>
                </tr>
                <tr>
                  <td><strong>Totaal</strong></td>
                  <td><strong>3-4 uur</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: 'center', padding: '2rem 0' }}>
        <TipBox type="tip" title="Klaar om te beginnen?">
          <p>Neem je tijd, volg de stappen, en aarzel niet om te experimenteren!</p>
        </TipBox>
        <Link href="/google-ai-studio" className="btn btn-primary btn-lg">
          <span>Start met deel 1: Google AI Studio</span>
          <span className="btn-icon">→</span>
        </Link>
      </section>
    </>
  );
}
