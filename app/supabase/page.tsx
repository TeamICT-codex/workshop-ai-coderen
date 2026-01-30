import StepCard from '@/components/StepCard';
import TipBox from '@/components/TipBox';
import CodeBlock from '@/components/CodeBlock';
import ExternalLink from '@/components/ExternalLink';
import PageNavigation from '@/components/PageNavigation';
import Illustration from '@/components/Illustration';

export default function SupabasePage() {
    return (
        <>
            <div className="page-header">
                <h1 className="page-title">
                    <span className="page-title-icon">🗄️</span>
                    <span>Deel 6: Supabase</span>
                </h1>
                <p className="page-subtitle">
                    Voeg een database toe om gegevens op te slaan
                </p>
            </div>

            <section>
                <h2>Waarom Supabase?</h2>
                <TipBox type="danger" title="Supabase is nodig als je data wilt opslaan">
                    <ul style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        <li>👤 Gebruikersaccounts en inloggen</li>
                        <li>📊 Scores en voortgang van leerlingen</li>
                        <li>📝 Ingevoerde gegevens die blijven bestaan</li>
                        <li>📋 Lijsten die bewaard blijven na herladen</li>
                    </ul>
                </TipBox>

                <h3>Wat is Supabase?</h3>
                <p>
                    Supabase is een <strong>gratis, open-source database platform</strong> met:
                </p>
                <ul>
                    <li>🗄️ <strong>PostgreSQL Database</strong> - Professionele, betrouwbare database</li>
                    <li>🔐 <strong>Authenticatie</strong> - Gebruikers laten inloggen</li>
                    <li>📦 <strong>Storage</strong> - Bestanden opslaan (afbeeldingen, documenten)</li>
                    <li>⚡ <strong>Realtime</strong> - Live updates (bijv. chat)</li>
                </ul>

                <div className="card">
                    <h4>De Complete Flow</h4>
                    <CodeBlock language="text">
                        {`👤 Gebruiker  →  🌐 Jouw App (Vercel)  →  🗄️ Supabase Database
                                                    ↓
                                            📊 Opgeslagen Data`}
                    </CodeBlock>
                </div>
            </section>

            <section>
                <h2>🚀 Supabase-account aanmaken</h2>

                <StepCard number={1} title="Ga naar Supabase">
                    <p>Open je browser en surf naar:</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        <ExternalLink href="https://supabase.com">
                            supabase.com
                        </ExternalLink>
                    </p>
                </StepCard>

                <StepCard number={2} title="Klik op Start your project">
                    <p>Je vindt deze knop prominent op de homepage.</p>
                </StepCard>

                <StepCard number={3} title="Registreer met GitHub">
                    <p>
                        Klik op <strong>"Continue with GitHub"</strong> - dit is het makkelijkst
                        en koppelt direct aan je bestaande account.
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>📦 Nieuw project aanmaken</h2>

                <StepCard number={1} title="Klik op New Project">
                    <p>Na het inloggen, klik op de groene "New Project" knop.</p>
                </StepCard>

                <StepCard number={2} title="Kies een organisatie">
                    <p>
                        Selecteer je persoonlijke organisatie (of maak er een aan).
                        Je kunt ook een team maken voor samenwerking.
                    </p>
                </StepCard>

                <StepCard number={3} title="Vul de projectdetails in">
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
                                    <td><strong>Name</strong></td>
                                    <td><code>mijn-app-database</code></td>
                                </tr>
                                <tr>
                                    <td><strong>Database Password</strong></td>
                                    <td>Kies een sterk wachtwoord</td>
                                </tr>
                                <tr>
                                    <td><strong>Region</strong></td>
                                    <td><code>West EU (Frankfurt)</code> - dichtst bij België/Nederland</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <TipBox type="danger" title="Bewaar je wachtwoord!">
                        Noteer het database wachtwoord ergens veilig.
                        Je hebt het later nodig voor directe database toegang.
                    </TipBox>
                </StepCard>

                <StepCard number={4} title="Wacht op de setup">
                    <p>
                        Klik op <strong>"Create new project"</strong>.
                        Het duurt 2-3 minuten voordat je database klaar is.
                    </p>
                </StepCard>
            </section>

            <section>
                <h2>🔑 Je Supabase-credentials vinden</h2>
                <p>Na het aanmaken, ga naar <strong>Settings</strong> → <strong>API</strong>:</p>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Credential</th>
                                <th>Waar te vinden</th>
                                <th>Waarvoor</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><strong>Project URL</strong></td>
                                <td><code>https://abc123.supabase.co</code></td>
                                <td>Verbinden met je database</td>
                            </tr>
                            <tr>
                                <td><strong>Anon Key</strong></td>
                                <td>Lange string (begint met eyJ...)</td>
                                <td>Publieke API calls vanuit je app</td>
                            </tr>
                            <tr>
                                <td><strong>Service Role Key</strong></td>
                                <td>Andere lange string</td>
                                <td>Admin toegang (alleen server-side!)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <TipBox type="danger" title="Service Role Key is geheim!">
                    De Service Role Key geeft volledige toegang tot je database.
                    Deel deze <strong>nooit</strong> en gebruik hem alleen in server-side code of Vercel environment variables.
                </TipBox>
            </section>

            <section>
                <h2>📊 Je eerste tabel maken</h2>

                <StepCard number={1} title="Ga naar Table Editor">
                    <p>In het linker menu, klik op <strong>Table Editor</strong>.</p>
                </StepCard>

                <StepCard number={2} title="Klik op New Table">
                    <p>Je ziet een interface om je tabel te definiëren.</p>
                </StepCard>

                <StepCard number={3} title="Definieer je kolommen">
                    <p>Bijvoorbeeld voor een scores-tabel:</p>
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th>Kolomnaam</th>
                                    <th>Type</th>
                                    <th>Extra</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>id</code></td>
                                    <td>int8</td>
                                    <td>Primary Key, auto-increment</td>
                                </tr>
                                <tr>
                                    <td><code>naam</code></td>
                                    <td>text</td>
                                    <td>-</td>
                                </tr>
                                <tr>
                                    <td><code>score</code></td>
                                    <td>int4</td>
                                    <td>-</td>
                                </tr>
                                <tr>
                                    <td><code>created_at</code></td>
                                    <td>timestamp</td>
                                    <td>Default: now()</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </StepCard>

                <StepCard number={4} title="Sla je tabel op">
                    <p>Klik op <strong>Save</strong>. Je tabel is klaar voor gebruik!</p>
                </StepCard>

                <Illustration
                    src="/images/supabase-table.png"
                    alt="Supabase Table Editor"
                    caption="De Supabase Table Editor met een voorbeeldtabel"
                />
            </section>

            <section>
                <h2>🔗 Supabase koppelen aan je app</h2>

                <h3>Stap 1: Installeer de Supabase Client</h3>
                <p>In je terminal (in VS Code):</p>
                <CodeBlock language="bash">
                    {`npm install @supabase/supabase-js`}
                </CodeBlock>

                <h3>Stap 2: Maak een configuratiebestand</h3>
                <p>Maak een bestand <code>lib/supabase.js</code>:</p>
                <CodeBlock language="javascript">
                    {`import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)`}
                </CodeBlock>

                <h3>Stap 3: Environment Variables instellen</h3>
                <p><strong>Lokaal:</strong> Maak een <code>.env.local</code> bestand:</p>
                <CodeBlock language="text">
                    {`NEXT_PUBLIC_SUPABASE_URL=https://abc123.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...jouw-anon-key`}
                </CodeBlock>

                <p><strong>In Vercel:</strong> Ga naar Settings → Environment Variables en voeg dezelfde variabelen toe.</p>
            </section>

            <section>
                <h2>📝 Data opslaan en ophalen</h2>

                <h3>Data toevoegen</h3>
                <CodeBlock language="javascript">
                    {`// Score opslaan
const { data, error } = await supabase
  .from('scores')
  .insert({ naam: 'Jan', score: 8 })`}
                </CodeBlock>

                <h3>Data ophalen</h3>
                <CodeBlock language="javascript">
                    {`// Alle scores ophalen, hoogste eerst
const { data, error } = await supabase
  .from('scores')
  .select('*')
  .order('score', { ascending: false })`}
                </CodeBlock>

                <h3>Data filteren</h3>
                <CodeBlock language="javascript">
                    {`// Alleen scores hoger dan 5
const { data, error } = await supabase
  .from('scores')
  .select('*')
  .gt('score', 5)`}
                </CodeBlock>

                <TipBox type="tip">
                    Vraag Antigravity: "Help me Supabase te integreren om scores op te slaan"
                    en het schrijft alle code voor je!
                </TipBox>
            </section>

            <section>
                <h2>🔐 Authenticatie (Optioneel)</h2>
                <p>Supabase biedt ook gratis gebruikersbeheer:</p>

                <h3>Beschikbare login-methodes</h3>
                <ul>
                    <li>📧 <strong>Email</strong> - Klassiek met wachtwoord</li>
                    <li>🔗 <strong>Magic Link</strong> - Inloggen via email link</li>
                    <li>🔵 <strong>Google</strong> - Inloggen met Google account</li>
                    <li>➕ <strong>En meer...</strong> - GitHub, Facebook, etc.</li>
                </ul>

                <p>
                    Ga naar <strong>Authentication</strong> → <strong>Providers</strong>
                    in je Supabase dashboard om login-methodes in te schakelen.
                </p>
            </section>

            <section>
                <h2>💰 Gratis tier-limieten</h2>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Resource</th>
                                <th>Gratis limiet</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Database opslag</td>
                                <td>500 MB</td>
                            </tr>
                            <tr>
                                <td>Bestandsopslag</td>
                                <td>1 GB</td>
                            </tr>
                            <tr>
                                <td>Bandbreedte</td>
                                <td>2 GB / maand</td>
                            </tr>
                            <tr>
                                <td>Gebruikers</td>
                                <td>Onbeperkt</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    Dit is ruim voldoende voor educatieve apps met een klas-omvang!
                </p>
            </section>

            <section>
                <h2>✅ Samenvatting</h2>
                <ul className="checklist">
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je hebt een Supabase account en project</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt tabellen aanmaken</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je weet hoe je Supabase koppelt aan je app</span>
                    </li>
                    <li>
                        <span className="checklist-icon">✓</span>
                        <span>Je kunt data opslaan en ophalen</span>
                    </li>
                </ul>

                <TipBox type="tip" title="Volgende stap">
                    Je hebt nu alle bouwstenen: code, hosting én database!
                    In het volgende deel leren we hoe je je app effectief deelt met anderen.
                </TipBox>
            </section>

            <PageNavigation
                prevHref="/vercel"
                prevLabel="Vercel"
                nextHref="/publiceren"
                nextLabel="Publiceren & Delen"
            />
        </>
    );
}
