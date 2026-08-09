import React from 'react';

const safe = (v, fallback = '') => (v == null ? fallback : v);
const arr = (v) => (Array.isArray(v) ? v : []);

function Section({ title, children, accent }) {
  if (!children) return null;
  return (
    <div style={{ marginBottom: 14 }}>
      <h2 style={{
        fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
        color: accent || '#176B5B', borderBottom: `1.5px solid ${accent || '#176B5B'}`,
        paddingBottom: 3, marginBottom: 8,
      }}>{title}</h2>
      {children}
    </div>
  );
}

function ContactLine({ data }) {
  const p = data?.personal || {};
  const parts = [p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean);
  return parts.length ? (
    <div style={{ fontSize: 10, color: '#444', display: 'flex', flexWrap: 'wrap', gap: '4px 12px' }}>
      {parts.map((x, i) => <span key={i}>{x}</span>)}
    </div>
  ) : null;
}

export function UniversalProfessional({ data, accent = '#176B5B' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#1a1a1a', lineHeight: 1.45, padding: '28px 32px' }}>
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111', marginBottom: 2 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 13, color: accent, fontWeight: 600, marginBottom: 6 }}>{p.jobTitle}</div>}
        <ContactLine data={data} />
      </div>
      {data?.summary && <Section title="Summary" accent={accent}><p style={{ margin: 0 }}>{data.summary}</p></Section>}
      {arr(data?.experience).length > 0 && (
        <Section title="Experience" accent={accent}>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong>{e.position}</strong>
                <span style={{ fontSize: 10, color: '#666', whiteSpace: 'nowrap' }}>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</span>
              </div>
              <div style={{ color: '#444', fontSize: 10.5 }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
              <ul style={{ margin: '4px 0 0 16px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i} style={{ marginBottom: 2 }}>{a}</li>)}</ul>
            </div>
          ))}
        </Section>
      )}
      {arr(data?.education).length > 0 && (
        <Section title="Education" accent={accent}>
          {arr(data.education).map((e) => (
            <div key={e.id} style={{ marginBottom: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong>{e.degree}</strong>
                <span style={{ fontSize: 10, color: '#666' }}>{e.start}{e.end ? ` – ${e.end}` : ''}</span>
              </div>
              <div style={{ color: '#444' }}>{e.institution}{e.location ? ` · ${e.location}` : ''}</div>
              {e.details && <div style={{ fontSize: 10, color: '#555' }}>{e.details}</div>}
            </div>
          ))}
        </Section>
      )}
      {arr(data?.skills).length > 0 && (
        <Section title="Skills" accent={accent}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {arr(data.skills).map((s) => (
              <span key={s.id} style={{ background: '#f0f4f2', borderRadius: 4, padding: '2px 8px', fontSize: 10.5 }}>{s.name}{s.level ? ` · ${s.level}` : ''}</span>
            ))}
          </div>
        </Section>
      )}
      {arr(data?.projects).length > 0 && (
        <Section title="Projects" accent={accent}>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 8 }}>
              <strong>{pr.name}</strong>
              {pr.tech && <span style={{ color: '#666', fontSize: 10 }}> — {pr.tech}</span>}
              {pr.description && <p style={{ margin: '2px 0 0' }}>{pr.description}</p>}
            </div>
          ))}
        </Section>
      )}
      {arr(data?.certifications).length > 0 && (
        <Section title="Certifications" accent={accent}>
          {arr(data.certifications).map((c) => <div key={c.id}>{c.name}{c.issuer ? ` — ${c.issuer}` : ''}{c.date ? ` (${c.date})` : ''}</div>)}
        </Section>
      )}
      {arr(data?.languages).length > 0 && (
        <Section title="Languages" accent={accent}>
          {arr(data.languages).map((l) => <span key={l.id} style={{ marginRight: 12 }}>{l.name}{l.level ? ` (${l.level})` : ''}</span>)}
        </Section>
      )}
      {arr(data?.awards).length > 0 && (
        <Section title="Awards" accent={accent}>
          <ul style={{ margin: 0, paddingLeft: 16 }}>{arr(data.awards).map((a, i) => <li key={i}>{a}</li>)}</ul>
        </Section>
      )}
      {arr(data?.interests).length > 0 && <Section title="Interests" accent={accent}>{arr(data.interests).join(' · ')}</Section>}
      {arr(data?.references).length > 0 && <Section title="References" accent={accent}>{arr(data.references).join(' · ')}</Section>}
    </div>
  );
}

export function CompactATS({ data, accent = '#176B5B' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#222', lineHeight: 1.4, padding: '20px 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: 10, borderBottom: '2px solid #333', paddingBottom: 8 }}>
        <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 2 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontWeight: 600, marginBottom: 4 }}>{p.jobTitle}</div>}
        <ContactLine data={data} />
      </div>
      {data?.summary && <div style={{ marginBottom: 8 }}><strong style={{ fontSize: 10, textTransform: 'uppercase' }}>Summary</strong><p style={{ margin: '2px 0 0' }}>{data.summary}</p></div>}
      {arr(data?.experience).length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <strong style={{ fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid #999', display: 'block', marginBottom: 4 }}>Experience</strong>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 6 }}>
              <div><strong>{e.position}</strong> | {e.company} | {e.start}{e.current ? '–Present' : e.end ? `–${e.end}` : ''}</div>
              <ul style={{ margin: '2px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {arr(data?.education).length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <strong style={{ fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid #999', display: 'block', marginBottom: 4 }}>Education</strong>
          {arr(data.education).map((e) => <div key={e.id}>{e.degree}, {e.institution}{e.end ? ` (${e.end})` : ''}</div>)}
        </div>
      )}
      {arr(data?.skills).length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <strong style={{ fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid #999', display: 'block', marginBottom: 4 }}>Skills</strong>
          {arr(data.skills).map((s) => s.name).join(' · ')}
        </div>
      )}
      {arr(data?.projects).length > 0 && (
        <div style={{ marginBottom: 8 }}>
          <strong style={{ fontSize: 10, textTransform: 'uppercase', borderBottom: '1px solid #999', display: 'block', marginBottom: 4 }}>Projects</strong>
          {arr(data.projects).map((pr) => <div key={pr.id}><strong>{pr.name}</strong>{pr.tech ? ` (${pr.tech})` : ''}{pr.description ? ` — ${pr.description}` : ''}</div>)}
        </div>
      )}
    </div>
  );
}

export function ExecutiveClassic({ data, accent = '#1a365d' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: '"Libre Baskerville", Georgia, serif', fontSize: 11, color: '#1a1a1a', lineHeight: 1.5, padding: '32px 36px' }}>
      <div style={{ textAlign: 'center', marginBottom: 18, borderBottom: `2px solid ${accent}`, paddingBottom: 12 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '0.04em', marginBottom: 4 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 12, fontStyle: 'italic', color: '#444' }}>{p.jobTitle}</div>}
        <div style={{ marginTop: 6, fontSize: 10, fontFamily: 'Inter, sans-serif' }}><ContactLine data={data} /></div>
      </div>
      {data?.summary && <Section title="Professional Summary" accent={accent}><p style={{ margin: 0, textAlign: 'justify' }}>{data.summary}</p></Section>}
      {arr(data?.experience).length > 0 && (
        <Section title="Professional Experience" accent={accent}>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ fontSize: 12 }}>{e.position}</strong>
                <em style={{ fontSize: 10 }}>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</em>
              </div>
              <div style={{ fontStyle: 'italic', color: '#444' }}>{e.company}{e.location ? `, ${e.location}` : ''}</div>
              <ul style={{ margin: '4px 0 0 18px', padding: 0, fontFamily: 'Inter, sans-serif', fontSize: 10.5 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </Section>
      )}
      {arr(data?.education).length > 0 && (
        <Section title="Education" accent={accent}>
          {arr(data.education).map((e) => (
            <div key={e.id} style={{ marginBottom: 6 }}>
              <strong>{e.degree}</strong> — {e.institution}
              {e.end && <span style={{ float: 'right', fontSize: 10 }}>{e.end}</span>}
            </div>
          ))}
        </Section>
      )}
      {arr(data?.skills).length > 0 && (
        <Section title="Core Competencies" accent={accent}>
          <div style={{ fontFamily: 'Inter, sans-serif' }}>{arr(data.skills).map((s) => s.name).join('  ·  ')}</div>
        </Section>
      )}
    </div>
  );
}

export function ModernSidebar({ data, accent = '#176B5B' }) {
  const p = data?.personal || {};
  return (
    <div style={{ display: 'flex', fontFamily: 'Inter, sans-serif', fontSize: 10.5, minHeight: '100%', color: '#1a1a1a' }}>
      <div style={{ width: '32%', background: accent, color: '#fff', padding: '24px 16px' }}>
        <h1 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4, lineHeight: 1.25 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 11, opacity: 0.9, marginBottom: 12 }}>{p.jobTitle}</div>}
        <div style={{ fontSize: 9.5, opacity: 0.85, marginBottom: 16, lineHeight: 1.6 }}>
          {p.email && <div>{p.email}</div>}{p.phone && <div>{p.phone}</div>}{p.location && <div>{p.location}</div>}
          {p.linkedin && <div>{p.linkedin}</div>}{p.github && <div>{p.github}</div>}{p.website && <div>{p.website}</div>}
        </div>
        {arr(data?.skills).length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6, borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: 3 }}>Skills</div>
            {arr(data.skills).map((s) => <div key={s.id} style={{ marginBottom: 3, fontSize: 10 }}>{s.name}</div>)}
          </div>
        )}
        {arr(data?.languages).length > 0 && (
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 6, borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: 3 }}>Languages</div>
            {arr(data.languages).map((l) => <div key={l.id} style={{ fontSize: 10 }}>{l.name}{l.level ? ` — ${l.level}` : ''}</div>)}
          </div>
        )}
      </div>
      <div style={{ flex: 1, padding: '24px 20px' }}>
        {data?.summary && <Section title="About" accent={accent}><p style={{ margin: 0 }}>{data.summary}</p></Section>}
        {arr(data?.experience).length > 0 && (
          <Section title="Experience" accent={accent}>
            {arr(data.experience).map((e) => (
              <div key={e.id} style={{ marginBottom: 10 }}>
                <strong>{e.position}</strong>
                <div style={{ fontSize: 10, color: '#555' }}>{e.company} · {e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</div>
                <ul style={{ margin: '3px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            ))}
          </Section>
        )}
        {arr(data?.education).length > 0 && (
          <Section title="Education" accent={accent}>
            {arr(data.education).map((e) => (
              <div key={e.id} style={{ marginBottom: 4 }}>
                <strong>{e.degree}</strong>
                <div style={{ fontSize: 10, color: '#555' }}>{e.institution}{e.end ? ` · ${e.end}` : ''}</div>
              </div>
            ))}
          </Section>
        )}
        {arr(data?.projects).length > 0 && (
          <Section title="Projects" accent={accent}>
            {arr(data.projects).map((pr) => (
              <div key={pr.id} style={{ marginBottom: 6 }}>
                <strong>{pr.name}</strong>{pr.tech ? <span style={{ color: '#666' }}> · {pr.tech}</span> : null}
                {pr.description && <p style={{ margin: '2px 0 0' }}>{pr.description}</p>}
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  );
}

export function MinimalClean({ data, accent = '#176B5B' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#222', lineHeight: 1.5, padding: '36px 40px' }}>
      <h1 style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 2 }}>{safe(p.fullName, 'Your Name')}</h1>
      {p.jobTitle && <div style={{ color: accent, fontWeight: 500, marginBottom: 8 }}>{p.jobTitle}</div>}
      <ContactLine data={data} />
      <div style={{ height: 1, background: '#e5e5e5', margin: '16px 0' }} />
      {data?.summary && <p style={{ marginBottom: 16, color: '#333' }}>{data.summary}</p>}
      {arr(data?.experience).length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Experience</h2>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span><strong>{e.position}</strong> at {e.company}</span>
                <span style={{ fontSize: 10, color: '#888' }}>{e.start}{e.current ? '–Now' : e.end ? `–${e.end}` : ''}</span>
              </div>
              <ul style={{ margin: '4px 0 0 16px', padding: 0, color: '#444' }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {arr(data?.education).length > 0 && (
        <div style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Education</h2>
          {arr(data.education).map((e) => <div key={e.id}>{e.degree} — {e.institution}</div>)}
        </div>
      )}
      {arr(data?.skills).length > 0 && (
        <div>
          <h2 style={{ fontSize: 12, fontWeight: 600, marginBottom: 6 }}>Skills</h2>
          <div style={{ color: '#444' }}>{arr(data.skills).map((s) => s.name).join('  ·  ')}</div>
        </div>
      )}
    </div>
  );
}

export function TechStack({ data, accent = '#0d9488' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1e293b', lineHeight: 1.45, padding: '24px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, borderBottom: `3px solid ${accent}`, paddingBottom: 10 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, fontFamily: '"Space Grotesk", sans-serif' }}>{safe(p.fullName, 'Your Name')}</h1>
          {p.jobTitle && <div style={{ color: accent, fontWeight: 600, fontFamily: '"Space Grotesk", sans-serif' }}>{p.jobTitle}</div>}
        </div>
        <div style={{ textAlign: 'right', fontSize: 9.5, color: '#64748b' }}>
          {p.email && <div>{p.email}</div>}{p.phone && <div>{p.phone}</div>}{p.location && <div>{p.location}</div>}{p.github && <div>{p.github}</div>}
        </div>
      </div>
      {data?.summary && <p style={{ marginBottom: 12 }}>{data.summary}</p>}
      {arr(data?.skills).length > 0 && (
        <div style={{ marginBottom: 12, display: 'flex', flexWrap: 'wrap', gap: 4 }}>
          {arr(data.skills).map((s) => (
            <span key={s.id} style={{ background: `${accent}18`, color: accent, borderRadius: 3, padding: '2px 7px', fontSize: 9.5, fontWeight: 600, fontFamily: '"Space Grotesk", sans-serif' }}>{s.name}</span>
          ))}
        </div>
      )}
      {arr(data?.experience).length > 0 && (
        <Section title="Experience" accent={accent}>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{e.position} @ {e.company}</strong>
                <span style={{ fontSize: 9.5, color: '#64748b' }}>{e.start}{e.current ? '–Now' : e.end ? `–${e.end}` : ''}</span>
              </div>
              <ul style={{ margin: '3px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </Section>
      )}
      {arr(data?.projects).length > 0 && (
        <Section title="Projects" accent={accent}>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 6 }}>
              <strong>{pr.name}</strong>
              {pr.tech && <code style={{ marginLeft: 6, fontSize: 9, background: '#f1f5f9', padding: '1px 4px', borderRadius: 2 }}>{pr.tech}</code>}
              {pr.description && <p style={{ margin: '2px 0 0' }}>{pr.description}</p>}
            </div>
          ))}
        </Section>
      )}
      {arr(data?.education).length > 0 && (
        <Section title="Education" accent={accent}>
          {arr(data.education).map((e) => <div key={e.id}>{e.degree} — {e.institution}{e.end ? ` (${e.end})` : ''}</div>)}
        </Section>
      )}
    </div>
  );
}

export function ElegantSerif({ data, accent = '#704214' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: '"Source Serif 4", Georgia, serif', fontSize: 11, color: '#1c1917', lineHeight: 1.55, padding: '30px 34px' }}>
      <div style={{ borderBottom: `1px solid ${accent}`, paddingBottom: 10, marginBottom: 14 }}>
        <h1 style={{ fontSize: 22, fontWeight: 600 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontStyle: 'italic', color: accent }}>{p.jobTitle}</div>}
        <div style={{ marginTop: 4, fontSize: 10, fontFamily: 'Inter, sans-serif' }}><ContactLine data={data} /></div>
      </div>
      {data?.summary && <p style={{ marginBottom: 14, fontStyle: 'italic' }}>{data.summary}</p>}
      {arr(data?.experience).length > 0 && (
        <Section title="Experience" accent={accent}>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 10 }}>
              <strong>{e.position}</strong>, {e.company}
              <span style={{ float: 'right', fontSize: 10, fontFamily: 'Inter, sans-serif' }}>{e.start}{e.current ? '–Present' : e.end ? `–${e.end}` : ''}</span>
              <ul style={{ margin: '3px 0 0 16px', padding: 0, fontFamily: 'Inter, sans-serif', fontSize: 10.5 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </Section>
      )}
      {arr(data?.education).length > 0 && (
        <Section title="Education" accent={accent}>
          {arr(data.education).map((e) => <div key={e.id}>{e.degree}, {e.institution}</div>)}
        </Section>
      )}
      {arr(data?.skills).length > 0 && (
        <Section title="Skills" accent={accent}>
          <span style={{ fontFamily: 'Inter, sans-serif' }}>{arr(data.skills).map((s) => s.name).join(' · ')}</span>
        </Section>
      )}
    </div>
  );
}

export function BoldHeader({ data, accent = '#176B5B' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1a1a1a', lineHeight: 1.45 }}>
      <div style={{ background: accent, color: '#fff', padding: '20px 28px' }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 2 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 13, opacity: 0.95 }}>{p.jobTitle}</div>}
        <div style={{ marginTop: 8, fontSize: 10, opacity: 0.85, display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
          {[p.email, p.phone, p.location, p.linkedin].filter(Boolean).map((x, i) => <span key={i}>{x}</span>)}
        </div>
      </div>
      <div style={{ padding: '18px 28px' }}>
        {data?.summary && <Section title="Summary" accent={accent}><p style={{ margin: 0 }}>{data.summary}</p></Section>}
        {arr(data?.experience).length > 0 && (
          <Section title="Experience" accent={accent}>
            {arr(data.experience).map((e) => (
              <div key={e.id} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{e.position}</strong>
                  <span style={{ fontSize: 10, color: '#666' }}>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</span>
                </div>
                <div style={{ color: '#555' }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                <ul style={{ margin: '3px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            ))}
          </Section>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {arr(data?.education).length > 0 && (
            <Section title="Education" accent={accent}>
              {arr(data.education).map((e) => (
                <div key={e.id} style={{ marginBottom: 4 }}>
                  <strong>{e.degree}</strong>
                  <div style={{ fontSize: 10, color: '#555' }}>{e.institution}</div>
                </div>
              ))}
            </Section>
          )}
          {arr(data?.skills).length > 0 && (
            <Section title="Skills" accent={accent}>{arr(data.skills).map((s) => s.name).join(', ')}</Section>
          )}
        </div>
        {arr(data?.projects).length > 0 && (
          <Section title="Projects" accent={accent}>
            {arr(data.projects).map((pr) => (
              <div key={pr.id} style={{ marginBottom: 4 }}>
                <strong>{pr.name}</strong>{pr.tech ? ` — ${pr.tech}` : ''}
                {pr.description && <div>{pr.description}</div>}
              </div>
            ))}
          </Section>
        )}
      </div>
    </div>
  );
}

export function Timeline({ data, accent = '#176B5B' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1a1a1a', lineHeight: 1.45, padding: '26px 30px' }}>
      <div style={{ marginBottom: 14 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ color: accent, fontWeight: 600 }}>{p.jobTitle}</div>}
        <ContactLine data={data} />
      </div>
      {data?.summary && <p style={{ marginBottom: 12, borderLeft: `3px solid ${accent}`, paddingLeft: 10 }}>{data.summary}</p>}
      {arr(data?.experience).length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <h2 style={{ fontSize: 11, fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Experience</h2>
          {arr(data.experience).map((e, idx) => (
            <div key={e.id} style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 12, flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: accent, marginTop: 3 }} />
                {idx < arr(data.experience).length - 1 && <div style={{ width: 2, flex: 1, background: `${accent}40`, marginTop: 2 }} />}
              </div>
              <div style={{ flex: 1 }}>
                <strong>{e.position}</strong>
                <div style={{ fontSize: 10, color: '#666' }}>{e.company} · {e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</div>
                <ul style={{ margin: '3px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      )}
      {arr(data?.education).length > 0 && (
        <Section title="Education" accent={accent}>
          {arr(data.education).map((e) => <div key={e.id}>{e.degree} — {e.institution}{e.end ? ` (${e.end})` : ''}</div>)}
        </Section>
      )}
      {arr(data?.skills).length > 0 && (
        <Section title="Skills" accent={accent}>{arr(data.skills).map((s) => s.name).join(' · ')}</Section>
      )}
    </div>
  );
}

export function CreativeSplit({ data, accent = '#7c3aed' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1a1a1a', lineHeight: 1.45, padding: 0 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 80 }}>
        <div style={{ background: accent, color: '#fff', padding: '20px 22px' }}>
          <h1 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>{safe(p.fullName, 'Your Name')}</h1>
          {p.jobTitle && <div style={{ opacity: 0.9 }}>{p.jobTitle}</div>}
        </div>
        <div style={{ background: '#f8f7fc', padding: '20px 22px', fontSize: 10, color: '#444' }}>
          {p.email && <div>{p.email}</div>}{p.phone && <div>{p.phone}</div>}{p.location && <div>{p.location}</div>}
          {p.linkedin && <div>{p.linkedin}</div>}{p.github && <div>{p.github}</div>}
        </div>
      </div>
      <div style={{ padding: '18px 22px' }}>
        {data?.summary && <Section title="Profile" accent={accent}><p style={{ margin: 0 }}>{data.summary}</p></Section>}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
          <div>
            {arr(data?.experience).length > 0 && (
              <Section title="Experience" accent={accent}>
                {arr(data.experience).map((e) => (
                  <div key={e.id} style={{ marginBottom: 8 }}>
                    <strong>{e.position}</strong>
                    <div style={{ fontSize: 10, color: '#666' }}>{e.company} · {e.start}{e.current ? '–Now' : e.end ? `–${e.end}` : ''}</div>
                    <ul style={{ margin: '2px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
                  </div>
                ))}
              </Section>
            )}
          </div>
          <div>
            {arr(data?.skills).length > 0 && (
              <Section title="Skills" accent={accent}>
                {arr(data.skills).map((s) => <div key={s.id} style={{ marginBottom: 2 }}>{s.name}</div>)}
              </Section>
            )}
            {arr(data?.education).length > 0 && (
              <Section title="Education" accent={accent}>
                {arr(data.education).map((e) => (
                  <div key={e.id} style={{ marginBottom: 4 }}>
                    <strong>{e.degree}</strong>
                    <div style={{ fontSize: 10 }}>{e.institution}</div>
                  </div>
                ))}
              </Section>
            )}
            {arr(data?.projects).length > 0 && (
              <Section title="Projects" accent={accent}>
                {arr(data.projects).map((pr) => <div key={pr.id} style={{ marginBottom: 4 }}><strong>{pr.name}</strong></div>)}
              </Section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}



/* ═══════════════════════════════════════════════════════════
   Templates 11–20 — structurally unique designs
   ═══════════════════════════════════════════════════════════ */

/* 11. Executive Professional — asymmetric premium corporate */
export function ExecutiveProfessional({ data, accent = '#0f2942' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1a1a1a', lineHeight: 1.45, padding: 0 }}>
      {/* Top band: name left, contact right */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 0, borderBottom: `3px solid ${accent}` }}>
        <div style={{ padding: '26px 28px 20px' }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: accent, marginBottom: 4 }}>{safe(p.fullName, 'Your Name')}</h1>
          {p.jobTitle && <div style={{ fontSize: 13, fontWeight: 500, color: '#444' }}>{p.jobTitle}</div>}
        </div>
        <div style={{ padding: '26px 28px 20px', background: '#f7f8fa', fontSize: 9.5, color: '#555', lineHeight: 1.7, textAlign: 'right' }}>
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
          {p.location && <div>{p.location}</div>}
          {p.linkedin && <div>{p.linkedin}</div>}
          {p.website && <div>{p.website}</div>}
        </div>
      </div>
      <div style={{ padding: '18px 28px 28px' }}>
        {data?.summary && (
          <div style={{ marginBottom: 16, paddingBottom: 14, borderBottom: '1px solid #e5e7eb' }}>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Executive Summary</div>
            <p style={{ margin: 0, color: '#333', fontSize: 11 }}>{data.summary}</p>
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1.65fr 1fr', gap: 24 }}>
          <div>
            {arr(data?.experience).length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 10, paddingBottom: 4, borderBottom: `1.5px solid ${accent}` }}>Experience</div>
                {arr(data.experience).map((e) => (
                  <div key={e.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <strong style={{ fontSize: 11.5 }}>{e.position}</strong>
                      <span style={{ fontSize: 9.5, color: '#666', whiteSpace: 'nowrap' }}>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</span>
                    </div>
                    <div style={{ fontSize: 10, color: '#555', marginBottom: 3 }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                    <ul style={{ margin: '0 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i} style={{ marginBottom: 2 }}>{a}</li>)}</ul>
                  </div>
                ))}
              </div>
            )}
            {arr(data?.projects).length > 0 && (
              <div>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 8, paddingBottom: 4, borderBottom: `1.5px solid ${accent}` }}>Key Initiatives</div>
                {arr(data.projects).map((pr) => (
                  <div key={pr.id} style={{ marginBottom: 6 }}>
                    <strong>{pr.name}</strong>{pr.tech ? <span style={{ color: '#666', fontSize: 9.5 }}> — {pr.tech}</span> : null}
                    {pr.description && <p style={{ margin: '2px 0 0' }}>{pr.description}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {arr(data?.education).length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 8, paddingBottom: 4, borderBottom: `1.5px solid ${accent}` }}>Education</div>
                {arr(data.education).map((e) => (
                  <div key={e.id} style={{ marginBottom: 8 }}>
                    <strong>{e.degree}</strong>
                    <div style={{ fontSize: 10, color: '#555' }}>{e.institution}</div>
                    {e.end && <div style={{ fontSize: 9.5, color: '#777' }}>{e.end}</div>}
                    {e.details && <div style={{ fontSize: 9.5, color: '#666' }}>{e.details}</div>}
                  </div>
                ))}
              </div>
            )}
            {arr(data?.skills).length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 8, paddingBottom: 4, borderBottom: `1.5px solid ${accent}` }}>Core Competencies</div>
                {arr(data.skills).map((s) => (
                  <div key={s.id} style={{ fontSize: 10, marginBottom: 3, paddingLeft: 8, borderLeft: `2px solid ${accent}40` }}>{s.name}</div>
                ))}
              </div>
            )}
            {arr(data?.certifications).length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Certifications</div>
                {arr(data.certifications).map((c) => <div key={c.id} style={{ fontSize: 10, marginBottom: 3 }}>{c.name}</div>)}
              </div>
            )}
            {arr(data?.languages).length > 0 && (
              <div>
                <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Languages</div>
                {arr(data.languages).map((l) => <div key={l.id} style={{ fontSize: 10 }}>{l.name}{l.level ? ` — ${l.level}` : ''}</div>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 12. Sidebar Rail — full-height left rail (different from colored sidebar) */
export function SidebarRail({ data, accent = '#134e4a' }) {
  const p = data?.personal || {};
  return (
    <div style={{ display: 'flex', fontFamily: 'Inter, sans-serif', fontSize: 10.5, minHeight: '100%', color: '#1a1a1a', lineHeight: 1.4 }}>
      {/* Narrow rail with stacked meta blocks */}
      <div style={{ width: 148, flexShrink: 0, background: '#0f766e', color: '#fff', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '22px 14px 16px', background: accent }}>
          <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.25, marginBottom: 4 }}>{safe(p.fullName, 'Your Name')}</div>
          {p.jobTitle && <div style={{ fontSize: 10, opacity: 0.9 }}>{p.jobTitle}</div>}
        </div>
        <div style={{ padding: '14px 14px 8px', fontSize: 9, lineHeight: 1.65, opacity: 0.95 }}>
          <div style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6, opacity: 0.7 }}>Contact</div>
          {p.email && <div style={{ marginBottom: 4, wordBreak: 'break-all' }}>{p.email}</div>}
          {p.phone && <div style={{ marginBottom: 4 }}>{p.phone}</div>}
          {p.location && <div style={{ marginBottom: 4 }}>{p.location}</div>}
          {p.linkedin && <div style={{ marginBottom: 4, wordBreak: 'break-all' }}>{p.linkedin}</div>}
          {p.github && <div style={{ marginBottom: 4, wordBreak: 'break-all' }}>{p.github}</div>}
          {p.website && <div style={{ wordBreak: 'break-all' }}>{p.website}</div>}
        </div>
        {arr(data?.skills).length > 0 && (
          <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8, fontSize: 9, opacity: 0.7 }}>Skills</div>
            {arr(data.skills).map((s) => (
              <div key={s.id} style={{ fontSize: 9.5, marginBottom: 5, paddingBottom: 5, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>{s.name}</div>
            ))}
          </div>
        )}
        {arr(data?.languages).length > 0 && (
          <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(255,255,255,0.15)', marginTop: 'auto' }}>
            <div style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6, fontSize: 9, opacity: 0.7 }}>Languages</div>
            {arr(data.languages).map((l) => (
              <div key={l.id} style={{ fontSize: 9.5, marginBottom: 3 }}>{l.name}{l.level ? ` · ${l.level}` : ''}</div>
            ))}
          </div>
        )}
        {arr(data?.certifications).length > 0 && (
          <div style={{ padding: '12px 14px 18px', borderTop: '1px solid rgba(255,255,255,0.15)' }}>
            <div style={{ fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6, fontSize: 9, opacity: 0.7 }}>Certifications</div>
            {arr(data.certifications).map((c) => (
              <div key={c.id} style={{ fontSize: 9, marginBottom: 4, lineHeight: 1.3 }}>{c.name}</div>
            ))}
          </div>
        )}
      </div>
      {/* Main column */}
      <div style={{ flex: 1, padding: '22px 22px 26px' }}>
        {data?.summary && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: accent, marginBottom: 6, letterSpacing: '0.06em', textTransform: 'uppercase' }}>About</div>
            <p style={{ margin: 0 }}>{data.summary}</p>
          </div>
        )}
        {arr(data?.experience).length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: accent, marginBottom: 10, letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: `2px solid ${accent}`, paddingBottom: 3 }}>Experience</div>
            {arr(data.experience).map((e) => (
              <div key={e.id} style={{ marginBottom: 12 }}>
                <strong style={{ fontSize: 11 }}>{e.position}</strong>
                <div style={{ fontSize: 9.5, color: '#555', margin: '1px 0 3px' }}>{e.company}{e.location ? ` · ${e.location}` : ''} · {e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</div>
                <ul style={{ margin: '0 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
        {arr(data?.projects).length > 0 && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: accent, marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: `2px solid ${accent}`, paddingBottom: 3 }}>Projects</div>
            {arr(data.projects).map((pr) => (
              <div key={pr.id} style={{ marginBottom: 8 }}>
                <strong>{pr.name}</strong>{pr.tech ? <span style={{ color: '#666', fontSize: 9.5 }}> · {pr.tech}</span> : null}
                {pr.description && <p style={{ margin: '2px 0 0' }}>{pr.description}</p>}
                {(pr.url || pr.github) && <div style={{ fontSize: 9, color: accent }}>{pr.url || pr.github}</div>}
              </div>
            ))}
          </div>
        )}
        {arr(data?.education).length > 0 && (
          <div>
            <div style={{ fontSize: 10, fontWeight: 700, color: accent, marginBottom: 8, letterSpacing: '0.06em', textTransform: 'uppercase', borderBottom: `2px solid ${accent}`, paddingBottom: 3 }}>Education</div>
            {arr(data.education).map((e) => (
              <div key={e.id} style={{ marginBottom: 6 }}>
                <strong>{e.degree}</strong>
                <div style={{ fontSize: 10, color: '#555' }}>{e.institution}{e.end ? ` · ${e.end}` : ''}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* 13. Minimalist Editorial — magazine-style large type + whitespace */
export function MinimalistEditorial({ data, accent = '#18181b' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#18181b', lineHeight: 1.6, padding: '40px 44px' }}>
      <div style={{ marginBottom: 8 }}>
        <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: 12 }}>Curriculum Vitae</div>
        <h1 style={{ fontSize: 36, fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 8 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 14, fontWeight: 500, color: accent, marginBottom: 16 }}>{p.jobTitle}</div>}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', fontSize: 10, color: '#71717a', marginBottom: 28, paddingBottom: 20, borderBottom: '1px solid #e4e4e7' }}>
        {[p.email, p.phone, p.location, p.website, p.linkedin, p.github].filter(Boolean).map((x, i) => <span key={i}>{x}</span>)}
      </div>
      {data?.summary && (
        <p style={{ fontSize: 13, lineHeight: 1.65, color: '#3f3f46', marginBottom: 32, maxWidth: 480 }}>{data.summary}</p>
      )}
      {arr(data?.experience).length > 0 && (
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: 16 }}>Experience</div>
          {arr(data.experience).map((e, idx) => (
            <div key={e.id} style={{ marginBottom: 20, display: 'grid', gridTemplateColumns: '100px 1fr', gap: 16 }}>
              <div style={{ fontSize: 10, color: '#a1a1aa', paddingTop: 2 }}>
                {e.start}{e.current ? ' —' : e.end ? ` – ${e.end}` : ''}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{e.position}</div>
                <div style={{ fontSize: 11, color: '#71717a', marginBottom: 6 }}>{e.company}{e.location ? `, ${e.location}` : ''}</div>
                <ul style={{ margin: 0, paddingLeft: 16, color: '#52525b', fontSize: 10.5 }}>{arr(e.achievements).map((a, i) => <li key={i} style={{ marginBottom: 3 }}>{a}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        {arr(data?.education).length > 0 && (
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: 12 }}>Education</div>
            {arr(data.education).map((e) => (
              <div key={e.id} style={{ marginBottom: 10 }}>
                <div style={{ fontWeight: 600 }}>{e.degree}</div>
                <div style={{ fontSize: 10.5, color: '#71717a' }}>{e.institution}</div>
              </div>
            ))}
          </div>
        )}
        {arr(data?.skills).length > 0 && (
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: 12 }}>Skills</div>
            <div style={{ color: '#52525b' }}>{arr(data.skills).map((s) => s.name).join('  ·  ')}</div>
          </div>
        )}
      </div>
      {arr(data?.projects).length > 0 && (
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a1a1aa', marginBottom: 12 }}>Selected Work</div>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 10 }}>
              <span style={{ fontWeight: 600 }}>{pr.name}</span>
              {pr.tech && <span style={{ color: '#a1a1aa' }}> — {pr.tech}</span>}
              {pr.description && <p style={{ margin: '3px 0 0', color: '#52525b', fontSize: 10.5 }}>{pr.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 14. Timeline Vertical — full vertical timeline as primary structure */
export function TimelineVertical({ data, accent = '#1d4ed8' }) {
  const p = data?.personal || {};
  const jobs = arr(data?.experience);
  const edus = arr(data?.education);
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1e293b', lineHeight: 1.45, padding: '24px 28px' }}>
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 2 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ color: accent, fontWeight: 600, marginBottom: 6 }}>{p.jobTitle}</div>}
        <ContactLine data={data} />
      </div>
      {data?.summary && (
        <div style={{ background: '#f1f5f9', borderRadius: 6, padding: '10px 14px', marginBottom: 18, fontSize: 10.5 }}>{data.summary}</div>
      )}
      {jobs.length > 0 && (
        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 14 }}>Career Timeline</div>
          {jobs.map((e, idx) => (
            <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '88px 28px 1fr', gap: 0, marginBottom: 0 }}>
              <div style={{ fontSize: 9, color: '#64748b', textAlign: 'right', paddingTop: 2, paddingRight: 8, lineHeight: 1.3 }}>
                <div style={{ fontWeight: 600, color: accent }}>{e.current ? 'Present' : (e.end || '')}</div>
                <div>{e.start}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#fff', border: `2.5px solid ${accent}`, flexShrink: 0, marginTop: 2 }} />
                {idx < jobs.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 24, background: `${accent}35` }} />}
              </div>
              <div style={{ paddingBottom: idx < jobs.length - 1 ? 16 : 4, paddingLeft: 4 }}>
                <strong style={{ fontSize: 11 }}>{e.position}</strong>
                <div style={{ fontSize: 10, color: '#64748b', marginBottom: 3 }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
                <ul style={{ margin: 0, paddingLeft: 14 }}>{arr(e.achievements).map((a, i) => <li key={i} style={{ marginBottom: 1 }}>{a}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      )}
      {edus.length > 0 && (
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 10 }}>Education Timeline</div>
          {edus.map((e, idx) => (
            <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '88px 28px 1fr', gap: 0 }}>
              <div style={{ fontSize: 9, color: '#64748b', textAlign: 'right', paddingRight: 8 }}>{e.end || e.start}</div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: accent, flexShrink: 0 }} />
                {idx < edus.length - 1 && <div style={{ width: 2, flex: 1, minHeight: 12, background: `${accent}35` }} />}
              </div>
              <div style={{ paddingBottom: 8, paddingLeft: 4 }}>
                <strong>{e.degree}</strong>
                <div style={{ fontSize: 10, color: '#64748b' }}>{e.institution}</div>
              </div>
            </div>
          ))}
        </div>
      )}
      {arr(data?.skills).length > 0 && (
        <div style={{ marginTop: 8, paddingTop: 12, borderTop: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Skills</div>
          <div>{arr(data.skills).map((s) => s.name).join(' · ')}</div>
        </div>
      )}
      {arr(data?.projects).length > 0 && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Projects</div>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 4 }}><strong>{pr.name}</strong>{pr.tech ? ` — ${pr.tech}` : ''}{pr.description ? `: ${pr.description}` : ''}</div>
          ))}
        </div>
      )}
    </div>
  );
}

/* 15. Creative Portfolio — project-forward branding */
export function CreativePortfolio({ data, accent = '#c026d3' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1a1a1a', lineHeight: 1.45, padding: 0 }}>
      {/* Branding strip */}
      <div style={{ background: accent, color: '#fff', padding: '28px 30px 24px' }}>
        <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', opacity: 0.7, marginBottom: 8 }}>Portfolio</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 4 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 14, opacity: 0.95, marginBottom: 12 }}>{p.jobTitle}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: 10, opacity: 0.85 }}>
          {[p.email, p.phone, p.website, p.linkedin, p.github].filter(Boolean).map((x, i) => <span key={i}>{x}</span>)}
        </div>
      </div>
      <div style={{ padding: '20px 30px 28px' }}>
        {data?.summary && <p style={{ marginBottom: 18, fontSize: 11.5, color: '#3f3f46' }}>{data.summary}</p>}
        {arr(data?.projects).length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 12, color: accent }}>Featured Projects</div>
            {arr(data.projects).map((pr) => (
              <div key={pr.id} style={{ marginBottom: 14, padding: '12px 14px', border: `1px solid ${accent}25`, borderLeft: `3px solid ${accent}`, borderRadius: '0 6px 6px 0' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <strong style={{ fontSize: 12 }}>{pr.name}</strong>
                  {(pr.url || pr.github) && <span style={{ fontSize: 9, color: accent }}>{pr.url || pr.github}</span>}
                </div>
                {pr.tech && <div style={{ fontSize: 9.5, color: accent, marginTop: 2 }}>{pr.tech}</div>}
                {pr.description && <p style={{ margin: '6px 0 0', color: '#52525b' }}>{pr.description}</p>}
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}>
          <div>
            {arr(data?.experience).length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 10, color: accent }}>Experience</div>
                {arr(data.experience).map((e) => (
                  <div key={e.id} style={{ marginBottom: 10 }}>
                    <strong>{e.position}</strong>
                    <div style={{ fontSize: 9.5, color: '#71717a' }}>{e.company} · {e.start}{e.current ? '–Now' : e.end ? `–${e.end}` : ''}</div>
                    <ul style={{ margin: '3px 0 0 14px', padding: 0, color: '#52525b' }}>{arr(e.achievements).slice(0, 3).map((a, i) => <li key={i}>{a}</li>)}</ul>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            {arr(data?.skills).length > 0 && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8, color: accent }}>Skills</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {arr(data.skills).map((s) => (
                    <span key={s.id} style={{ background: `${accent}12`, color: accent, borderRadius: 3, padding: '3px 8px', fontSize: 9.5, fontWeight: 500 }}>{s.name}</span>
                  ))}
                </div>
              </div>
            )}
            {arr(data?.education).length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8, color: accent }}>Education</div>
                {arr(data.education).map((e) => (
                  <div key={e.id} style={{ marginBottom: 6 }}>
                    <strong>{e.degree}</strong>
                    <div style={{ fontSize: 10, color: '#71717a' }}>{e.institution}</div>
                  </div>
                ))}
              </div>
            )}
            {arr(data?.languages).length > 0 && (
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 6, color: accent }}>Languages</div>
                {arr(data.languages).map((l) => <div key={l.id} style={{ fontSize: 10 }}>{l.name}{l.level ? ` (${l.level})` : ''}</div>)}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 16. Compact ATS Pro — pure single column, max machine readability */
export function CompactATSPro({ data, accent = '#111827' }) {
  const p = data?.personal || {};
  const H = ({ children }) => (
    <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', borderBottom: '1px solid #374151', margin: '10px 0 5px', paddingBottom: 2, color: accent }}>{children}</div>
  );
  return (
    <div style={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: 10.5, color: '#111', lineHeight: 1.35, padding: '18px 22px' }}>
      <div style={{ textAlign: 'center', marginBottom: 8 }}>
        <div style={{ fontSize: 18, fontWeight: 700 }}>{safe(p.fullName, 'Your Name')}</div>
        {p.jobTitle && <div style={{ fontSize: 11, fontWeight: 600, margin: '2px 0' }}>{p.jobTitle}</div>}
        <div style={{ fontSize: 9.5 }}>
          {[p.email, p.phone, p.location, p.linkedin, p.github, p.website].filter(Boolean).join(' | ')}
        </div>
      </div>
      {data?.summary && (<><H>Professional Summary</H><p style={{ margin: 0 }}>{data.summary}</p></>)}
      {arr(data?.experience).length > 0 && (
        <>
          <H>Work Experience</H>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 7 }}>
              <div><strong>{e.position}</strong> | {e.company}{e.location ? ` | ${e.location}` : ''}</div>
              <div style={{ fontSize: 9.5 }}>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</div>
              <ul style={{ margin: '2px 0 0 16px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </>
      )}
      {arr(data?.education).length > 0 && (
        <>
          <H>Education</H>
          {arr(data.education).map((e) => (
            <div key={e.id} style={{ marginBottom: 4 }}>
              <strong>{e.degree}</strong> | {e.institution}{e.end ? ` | ${e.end}` : ''}
              {e.details && <div style={{ fontSize: 9.5 }}>{e.details}</div>}
            </div>
          ))}
        </>
      )}
      {arr(data?.skills).length > 0 && (
        <><H>Skills</H><div>{arr(data.skills).map((s) => s.name).join(', ')}</div></>
      )}
      {arr(data?.projects).length > 0 && (
        <>
          <H>Projects</H>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 4 }}>
              <strong>{pr.name}</strong>{pr.tech ? ` — ${pr.tech}` : ''}{pr.description ? `: ${pr.description}` : ''}
              {(pr.url || pr.github) && <div style={{ fontSize: 9.5 }}>{pr.url || pr.github}</div>}
            </div>
          ))}
        </>
      )}
      {arr(data?.certifications).length > 0 && (
        <><H>Certifications</H>{arr(data.certifications).map((c) => <div key={c.id}>{c.name}{c.issuer ? `, ${c.issuer}` : ''}{c.date ? ` (${c.date})` : ''}</div>)}</>
      )}
      {arr(data?.languages).length > 0 && (
        <><H>Languages</H><div>{arr(data.languages).map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join(', ')}</div></>
      )}
      {arr(data?.awards).length > 0 && (
        <><H>Awards</H><ul style={{ margin: 0, paddingLeft: 16 }}>{arr(data.awards).map((a, i) => <li key={i}>{a}</li>)}</ul></>
      )}
    </div>
  );
}

/* 17. Modern Grid — deliberate section grid composition */
export function ModernGrid({ data, accent = '#4f46e5' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#1e1b4b', lineHeight: 1.45, padding: '22px 24px' }}>
      {/* Header spans full width */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 16, alignItems: 'end', marginBottom: 16, paddingBottom: 12, borderBottom: `2px solid ${accent}` }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em' }}>{safe(p.fullName, 'Your Name')}</h1>
          {p.jobTitle && <div style={{ color: accent, fontWeight: 600, fontSize: 12 }}>{p.jobTitle}</div>}
        </div>
        <div style={{ fontSize: 9.5, color: '#6366f1', textAlign: 'right', lineHeight: 1.6 }}>
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
          {p.location && <div>{p.location}</div>}
        </div>
      </div>
      {/* Summary full width */}
      {data?.summary && (
        <div style={{ marginBottom: 14, padding: '10px 12px', background: '#eef2ff', borderRadius: 6 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 4 }}>Summary</div>
          <p style={{ margin: 0 }}>{data.summary}</p>
        </div>
      )}
      {/* 2-col: experience + skills/edu */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, marginBottom: 14 }}>
        <div>
          {arr(data?.experience).length > 0 && (
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>Experience</div>
              {arr(data.experience).map((e) => (
                <div key={e.id} style={{ marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid #e0e7ff' }}>
                  <strong>{e.position}</strong>
                  <div style={{ fontSize: 9.5, color: '#6366f1' }}>{e.company} · {e.start}{e.current ? '–Present' : e.end ? `–${e.end}` : ''}</div>
                  <ul style={{ margin: '3px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          {arr(data?.skills).length > 0 && (
            <div style={{ marginBottom: 12, padding: '10px 12px', background: '#f5f3ff', borderRadius: 6 }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Skills</div>
              {arr(data.skills).map((s) => <div key={s.id} style={{ marginBottom: 3 }}>{s.name}{s.level ? <span style={{ color: '#818cf8', fontSize: 9 }}> · {s.level}</span> : null}</div>)}
            </div>
          )}
          {arr(data?.education).length > 0 && (
            <div style={{ marginBottom: 12, padding: '10px 12px', background: '#f5f3ff', borderRadius: 6 }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 6 }}>Education</div>
              {arr(data.education).map((e) => (
                <div key={e.id} style={{ marginBottom: 6 }}>
                  <strong>{e.degree}</strong>
                  <div style={{ fontSize: 9.5, color: '#6366f1' }}>{e.institution}</div>
                </div>
              ))}
            </div>
          )}
          {arr(data?.languages).length > 0 && (
            <div style={{ padding: '10px 12px', background: '#f5f3ff', borderRadius: 6 }}>
              <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 4 }}>Languages</div>
              {arr(data.languages).map((l) => <div key={l.id}>{l.name}{l.level ? ` (${l.level})` : ''}</div>)}
            </div>
          )}
        </div>
      </div>
      {/* Projects full width row */}
      {arr(data?.projects).length > 0 && (
        <div>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>Projects</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {arr(data.projects).map((pr) => (
              <div key={pr.id} style={{ padding: '8px 10px', border: '1px solid #e0e7ff', borderRadius: 6 }}>
                <strong>{pr.name}</strong>
                {pr.tech && <div style={{ fontSize: 9, color: accent }}>{pr.tech}</div>}
                {pr.description && <p style={{ margin: '3px 0 0', fontSize: 9.5 }}>{pr.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 18. Elegant Split — horizontal top split + balanced body */
export function ElegantSplit({ data, accent = '#7c2d12' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: '"Source Serif 4", Georgia, serif', fontSize: 10.5, color: '#1c1917', lineHeight: 1.5, padding: 0 }}>
      {/* Horizontal split header */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 100 }}>
        <div style={{ background: accent, color: '#fef3c7', padding: '28px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 6, lineHeight: 1.2 }}>{safe(p.fullName, 'Your Name')}</h1>
          {p.jobTitle && <div style={{ fontSize: 12, fontStyle: 'italic', opacity: 0.9 }}>{p.jobTitle}</div>}
        </div>
        <div style={{ background: '#fef3c7', padding: '28px 26px', display: 'flex', flexDirection: 'column', justifyContent: 'center', fontSize: 10, color: '#7c2d12', lineHeight: 1.7, fontFamily: 'Inter, sans-serif' }}>
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
          {p.location && <div>{p.location}</div>}
          {p.linkedin && <div>{p.linkedin}</div>}
          {p.website && <div>{p.website}</div>}
        </div>
      </div>
      <div style={{ padding: '20px 26px 28px' }}>
        {data?.summary && (
          <div style={{ marginBottom: 16, textAlign: 'center', maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>
            <p style={{ margin: 0, fontStyle: 'italic', color: '#44403c' }}>{data.summary}</p>
          </div>
        )}
        <div style={{ height: 1, background: `${accent}30`, margin: '0 0 16px' }} />
        {arr(data?.experience).length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: accent, textAlign: 'center', marginBottom: 12 }}>Professional Experience</div>
            {arr(data.experience).map((e) => (
              <div key={e.id} style={{ marginBottom: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <strong style={{ fontSize: 12 }}>{e.position}</strong>
                  <span style={{ fontSize: 9.5, fontFamily: 'Inter, sans-serif', color: '#78716c' }}>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</span>
                </div>
                <div style={{ fontStyle: 'italic', color: '#57534e', marginBottom: 3 }}>{e.company}{e.location ? `, ${e.location}` : ''}</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontFamily: 'Inter, sans-serif', fontSize: 10 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
              </div>
            ))}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          {arr(data?.education).length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>Education</div>
              {arr(data.education).map((e) => (
                <div key={e.id} style={{ marginBottom: 6 }}>
                  <strong>{e.degree}</strong>
                  <div style={{ fontSize: 10, fontFamily: 'Inter, sans-serif', color: '#57534e' }}>{e.institution}{e.end ? ` · ${e.end}` : ''}</div>
                </div>
              ))}
            </div>
          )}
          {arr(data?.skills).length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>Skills</div>
              <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10 }}>{arr(data.skills).map((s) => s.name).join(' · ')}</div>
            </div>
          )}
        </div>
        {arr(data?.projects).length > 0 && (
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: accent, marginBottom: 8 }}>Projects</div>
            {arr(data.projects).map((pr) => (
              <div key={pr.id} style={{ marginBottom: 4, fontFamily: 'Inter, sans-serif', fontSize: 10 }}>
                <strong style={{ fontFamily: '"Source Serif 4", Georgia, serif' }}>{pr.name}</strong>{pr.tech ? ` — ${pr.tech}` : ''}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* 19. Tech Developer — skills matrix + monospace accents */
export function TechDeveloper({ data, accent = '#0ea5e9' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10.5, color: '#0f172a', lineHeight: 1.4, padding: '20px 24px' }}>
      {/* Header with mono contact */}
      <div style={{ marginBottom: 12, paddingBottom: 10, borderBottom: `2px solid ${accent}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, fontFamily: '"Space Grotesk", Inter, sans-serif', letterSpacing: '-0.02em' }}>{safe(p.fullName, 'Your Name')}</h1>
            {p.jobTitle && <div style={{ color: accent, fontWeight: 600, fontFamily: '"Space Grotesk", Inter, sans-serif' }}>{p.jobTitle}</div>}
          </div>
          <div style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 8.5, color: '#64748b', textAlign: 'right', lineHeight: 1.55 }}>
            {p.email && <div>{p.email}</div>}
            {p.github && <div>{p.github}</div>}
            {p.linkedin && <div>{p.linkedin}</div>}
            {p.website && <div>{p.website}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.location && <div>{p.location}</div>}
          </div>
        </div>
      </div>
      {/* Skills as code-like tags first */}
      {arr(data?.skills).length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 6, fontFamily: 'ui-monospace, monospace' }}>{'// skills'}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {arr(data.skills).map((s) => (
              <span key={s.id} style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', fontSize: 9,
                background: '#f0f9ff', color: '#0369a1', border: '1px solid #bae6fd',
                borderRadius: 3, padding: '2px 7px',
              }}>{s.name}</span>
            ))}
          </div>
        </div>
      )}
      {data?.summary && (
        <p style={{ marginBottom: 12, color: '#334155' }}>{data.summary}</p>
      )}
      {arr(data?.experience).length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 8, fontFamily: 'ui-monospace, monospace' }}>{'// experience'}</div>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ fontFamily: '"Space Grotesk", Inter, sans-serif' }}>{e.position} @ {e.company}</strong>
                <span style={{ fontSize: 9, fontFamily: 'ui-monospace, monospace', color: '#94a3b8' }}>{e.start}{e.current ? '→now' : e.end ? `→${e.end}` : ''}</span>
              </div>
              <ul style={{ margin: '3px 0 0 14px', padding: 0 }}>{arr(e.achievements).map((a, i) => <li key={i}>{a}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {arr(data?.projects).length > 0 && (
        <div style={{ marginBottom: 12 }}>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 8, fontFamily: 'ui-monospace, monospace' }}>{'// projects'}</div>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 8, padding: '8px 10px', background: '#f8fafc', borderRadius: 4, border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong style={{ fontFamily: '"Space Grotesk", Inter, sans-serif' }}>{pr.name}</strong>
                {(pr.github || pr.url) && <span style={{ fontSize: 8.5, fontFamily: 'ui-monospace, monospace', color: accent }}>{pr.github || pr.url}</span>}
              </div>
              {pr.tech && (
                <div style={{ marginTop: 3 }}>
                  {pr.tech.split(/,\s*/).map((t, i) => (
                    <span key={i} style={{ fontFamily: 'ui-monospace, monospace', fontSize: 8.5, color: '#0369a1', marginRight: 6 }}>{t}</span>
                  ))}
                </div>
              )}
              {pr.description && <p style={{ margin: '4px 0 0', fontSize: 10 }}>{pr.description}</p>}
            </div>
          ))}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {arr(data?.education).length > 0 && (
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 6, fontFamily: 'ui-monospace, monospace' }}>{'// education'}</div>
            {arr(data.education).map((e) => <div key={e.id} style={{ marginBottom: 4 }}><strong>{e.degree}</strong><div style={{ fontSize: 9.5, color: '#64748b' }}>{e.institution}{e.end ? ` · ${e.end}` : ''}</div></div>)}
          </div>
        )}
        {arr(data?.certifications).length > 0 && (
          <div>
            <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 6, fontFamily: 'ui-monospace, monospace' }}>{'// certifications'}</div>
            {arr(data.certifications).map((c) => <div key={c.id} style={{ marginBottom: 3 }}>{c.name}</div>)}
          </div>
        )}
      </div>
    </div>
  );
}

/* 20. Premium Luxury — refined high-end spacing and type */
export function PremiumLuxury({ data, accent = '#292524' }) {
  const p = data?.personal || {};
  return (
    <div style={{ fontFamily: '"Libre Baskerville", Georgia, serif', fontSize: 10.5, color: '#1c1917', lineHeight: 1.55, padding: '36px 40px' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ width: 40, height: 1, background: accent, margin: '0 auto 16px' }} />
        <h1 style={{ fontSize: 26, fontWeight: 400, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>{safe(p.fullName, 'Your Name')}</h1>
        {p.jobTitle && <div style={{ fontSize: 12, fontStyle: 'italic', color: '#57534e', marginBottom: 12 }}>{p.jobTitle}</div>}
        <div style={{ fontSize: 9.5, fontFamily: 'Inter, sans-serif', color: '#78716c', letterSpacing: '0.02em' }}>
          {[p.email, p.phone, p.location].filter(Boolean).join('  ·  ')}
        </div>
        {(p.linkedin || p.website || p.github) && (
          <div style={{ fontSize: 9, fontFamily: 'Inter, sans-serif', color: '#a8a29e', marginTop: 4 }}>
            {[p.linkedin, p.website, p.github].filter(Boolean).join('  ·  ')}
          </div>
        )}
        <div style={{ width: 40, height: 1, background: accent, margin: '16px auto 0' }} />
      </div>
      {data?.summary && (
        <div style={{ marginBottom: 22, textAlign: 'center' }}>
          <p style={{ margin: 0, fontStyle: 'italic', maxWidth: 460, marginLeft: 'auto', marginRight: 'auto', color: '#44403c' }}>{data.summary}</p>
        </div>
      )}
      {arr(data?.experience).length > 0 && (
        <div style={{ marginBottom: 22 }}>
          <div style={{ textAlign: 'center', fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 14 }}>Experience</div>
          {arr(data.experience).map((e) => (
            <div key={e.id} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 2 }}>
                <strong style={{ fontSize: 12 }}>{e.position}</strong>
                <span style={{ fontSize: 9, fontFamily: 'Inter, sans-serif', color: '#a8a29e', letterSpacing: '0.04em' }}>
                  {e.start}{e.current ? ' — Present' : e.end ? ` — ${e.end}` : ''}
                </span>
              </div>
              <div style={{ fontStyle: 'italic', color: '#57534e', marginBottom: 4 }}>{e.company}{e.location ? `, ${e.location}` : ''}</div>
              <ul style={{ margin: 0, paddingLeft: 16, fontFamily: 'Inter, sans-serif', fontSize: 10, color: '#44403c' }}>
                {arr(e.achievements).map((a, i) => <li key={i} style={{ marginBottom: 2 }}>{a}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {arr(data?.education).length > 0 && (
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 10 }}>Education</div>
            {arr(data.education).map((e) => (
              <div key={e.id} style={{ marginBottom: 8 }}>
                <strong>{e.degree}</strong>
                <div style={{ fontSize: 10, fontFamily: 'Inter, sans-serif', color: '#57534e' }}>{e.institution}</div>
                {e.end && <div style={{ fontSize: 9, fontFamily: 'Inter, sans-serif', color: '#a8a29e' }}>{e.end}</div>}
              </div>
            ))}
          </div>
        )}
        {arr(data?.skills).length > 0 && (
          <div>
            <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 10 }}>Expertise</div>
            <div style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: '#44403c', lineHeight: 1.8 }}>
              {arr(data.skills).map((s) => s.name).join('\n').split('\n').map((name, i) => (
                <div key={i}>{name}</div>
              ))}
            </div>
          </div>
        )}
      </div>
      {arr(data?.projects).length > 0 && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: accent, marginBottom: 10, textAlign: 'center' }}>Selected Work</div>
          {arr(data.projects).map((pr) => (
            <div key={pr.id} style={{ marginBottom: 6, textAlign: 'center' }}>
              <strong>{pr.name}</strong>
              {pr.tech && <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 9.5, color: '#78716c' }}> — {pr.tech}</span>}
            </div>
          ))}
        </div>
      )}
      {arr(data?.languages).length > 0 && (
        <div style={{ marginTop: 16, textAlign: 'center', fontFamily: 'Inter, sans-serif', fontSize: 10, color: '#78716c' }}>
          {arr(data.languages).map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join('  ·  ')}
        </div>
      )}
    </div>
  );
}

export const TEMPLATE_REGISTRY = [
  { id: 'universal-professional', name: 'Universal Professional', description: 'Clean single-column layout that works for almost any industry.', category: 'Professional', ats: true, recommended: true, Component: UniversalProfessional, defaultAccent: '#176B5B' },
  { id: 'compact-ats', name: 'Compact ATS', description: 'Dense, keyword-friendly format optimized for applicant tracking systems.', category: 'ATS', ats: true, recommended: true, Component: CompactATS, defaultAccent: '#176B5B' },
  { id: 'executive-classic', name: 'Executive Classic', description: 'Formal serif design for senior and leadership roles.', category: 'Executive', ats: true, recommended: true, Component: ExecutiveClassic, defaultAccent: '#1a365d' },
  { id: 'modern-sidebar', name: 'Modern Sidebar', description: 'Two-column layout with a colored sidebar for contact and skills.', category: 'Modern', ats: false, Component: ModernSidebar, defaultAccent: '#176B5B' },
  { id: 'minimal-clean', name: 'Minimal Clean', description: 'Spacious, understated design with generous white space.', category: 'Minimal', ats: true, Component: MinimalClean, defaultAccent: '#176B5B' },
  { id: 'tech-stack', name: 'Tech Stack', description: 'Modern tech-focused layout with skill tags and monospace accents.', category: 'Tech', ats: true, Component: TechStack, defaultAccent: '#0d9488' },
  { id: 'elegant-serif', name: 'Elegant Serif', description: 'Refined typography for creative and academic profiles.', category: 'Creative', ats: false, Component: ElegantSerif, defaultAccent: '#704214' },
  { id: 'bold-header', name: 'Bold Header', description: 'Strong colored header with clear visual hierarchy.', category: 'Modern', ats: true, Component: BoldHeader, defaultAccent: '#176B5B' },
  { id: 'timeline', name: 'Timeline', description: 'Visual timeline for experience that emphasizes career progression.', category: 'Modern', ats: false, Component: Timeline, defaultAccent: '#176B5B' },
  { id: 'creative-split', name: 'Creative Split', description: 'Asymmetric split header for design and creative roles.', category: 'Creative', ats: false, Component: CreativeSplit, defaultAccent: '#7c3aed' },
  { id: 'executive-professional', name: 'Executive Professional', description: 'Premium corporate layout with asymmetric header for senior roles.', category: 'Executive', ats: true, recommended: true, Component: ExecutiveProfessional, defaultAccent: '#0f2942' },
  { id: 'sidebar-rail', name: 'Sidebar Rail', description: 'Full-height meta rail with contact, skills, and certifications.', category: 'Modern', ats: false, Component: SidebarRail, defaultAccent: '#134e4a' },
  { id: 'minimalist-editorial', name: 'Minimalist Editorial', description: 'Magazine-inspired large type and generous editorial whitespace.', category: 'Minimal', ats: true, Component: MinimalistEditorial, defaultAccent: '#18181b' },
  { id: 'timeline-vertical', name: 'Timeline Resume', description: 'Chronological timeline with nodes for career and education.', category: 'Modern', ats: false, Component: TimelineVertical, defaultAccent: '#1d4ed8' },
  { id: 'creative-portfolio', name: 'Creative Portfolio', description: 'Project-forward design for designers and creative professionals.', category: 'Creative', ats: false, Component: CreativePortfolio, defaultAccent: '#c026d3' },
  { id: 'compact-ats-pro', name: 'Compact ATS Professional', description: 'Maximum ATS readability in a dense single-column structure.', category: 'ATS', ats: true, recommended: true, Component: CompactATSPro, defaultAccent: '#111827' },
  { id: 'modern-grid', name: 'Modern Grid', description: 'Deliberate grid composition across summary, experience, and skills.', category: 'Modern', ats: true, Component: ModernGrid, defaultAccent: '#4f46e5' },
  { id: 'elegant-split', name: 'Elegant Split Layout', description: 'Horizontal split header balancing identity and contact details.', category: 'Professional', ats: false, Component: ElegantSplit, defaultAccent: '#7c2d12' },
  { id: 'tech-developer', name: 'Tech / Developer', description: 'Skills-first technical resume with monospace accents for engineers.', category: 'Tech', ats: true, Component: TechDeveloper, defaultAccent: '#0ea5e9' },
  { id: 'premium-luxury', name: 'Premium Luxury', description: 'High-end refined spacing and typography for executive profiles.', category: 'Executive', ats: true, Component: PremiumLuxury, defaultAccent: '#292524' },
];

export function getTemplate(id) {
  return TEMPLATE_REGISTRY.find((t) => t.id === id) || TEMPLATE_REGISTRY[0];
}
