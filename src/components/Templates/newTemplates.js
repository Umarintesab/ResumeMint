import React from 'react';

// ============================================================
// SHARED STYLING HELPERS
// ============================================================
const Section = ({ title, children, accent, serif }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ 
      fontSize: 11, 
      fontWeight: 700, 
      letterSpacing: 1.4, 
      color: accent, 
      marginBottom: 8, 
      fontFamily: serif ? "'Source Serif 4', serif" : "'Inter', sans-serif", 
      textTransform: "uppercase" 
    }}>
      {title}
    </div>
    {children}
  </div>
);

const A4 = { width: 794, height: 1123 };

// ============================================================
// TEMPLATE #31 — ARCHITECT
// ============================================================
export const ArchitectTemplate = ({ data, accent }) => {
  const p = data.personal;
  return (
    <div className="w-full h-full bg-white" style={{ 
      fontFamily: "'Inter', sans-serif", 
      padding: "48px 52px",
      background: "#faf9f8"
    }}>
      <div style={{ 
        position: "absolute", 
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: "radial-gradient(circle at 20px 20px, #e8e6e4 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        opacity: 0.3,
        pointerEvents: "none"
      }} />
      
      <div style={{ 
        border: `2px solid ${accent}`, 
        padding: "32px 36px",
        position: "relative"
      }}>
        <div style={{ 
          position: "absolute", 
          top: -10, left: -10, 
          width: 20, height: 20, 
          borderLeft: `2px solid ${accent}`, 
          borderTop: `2px solid ${accent}` 
        }} />
        <div style={{ 
          position: "absolute", 
          top: -10, right: -10, 
          width: 20, height: 20, 
          borderRight: `2px solid ${accent}`, 
          borderTop: `2px solid ${accent}` 
        }} />
        <div style={{ 
          position: "absolute", 
          bottom: -10, left: -10, 
          width: 20, height: 20, 
          borderLeft: `2px solid ${accent}`, 
          borderBottom: `2px solid ${accent}` 
        }} />
        <div style={{ 
          position: "absolute", 
          bottom: -10, right: -10, 
          width: 20, height: 20, 
          borderRight: `2px solid ${accent}`, 
          borderBottom: `2px solid ${accent}` 
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#1c1917", letterSpacing: 4 }}>{p.fullName || "Your Name"}</div>
            <div style={{ fontSize: 11, color: accent, fontWeight: 600, letterSpacing: 2 }}>{(p.title || "").toUpperCase()}</div>
          </div>
          <div style={{ fontSize: 9, color: "#78716c", textAlign: "right", lineHeight: 1.8 }}>
            {p.email && <div>✉ {p.email}</div>}
            {p.phone && <div>☏ {p.phone}</div>}
            {p.location && <div>⌂ {p.location}</div>}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
          <div>
            {data.summary && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>SPECIFICATION</div>
                <p style={{ fontSize: 10.5, lineHeight: 1.6, color: "#44403c" }}>{data.summary}</p>
              </div>
            )}
            
            {data.experience.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 8 }}>PROJECTS</div>
                {data.experience.map(e => (
                  <div key={e.id} style={{ marginBottom: 12, borderLeft: `2px solid ${accent}22`, paddingLeft: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 700 }}>{e.position}</div>
                    <div style={{ fontSize: 9.5, color: accent, fontWeight: 600 }}>{e.company} · {e.start}–{e.current ? "Present" : e.end}</div>
                    <ul style={{ paddingLeft: 14, marginTop: 4 }}>
                      {e.achievements.slice(0, 2).map((a, i) => (
                        <li key={i} style={{ fontSize: 9.5, lineHeight: 1.5, listStyle: "square" }}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {data.skills.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>TECHNICAL SKILLS</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {data.skills.map(s => (
                    <span key={s.id} style={{ fontSize: 9, border: `1px solid ${accent}`, color: accent, padding: "2px 8px", borderRadius: 2 }}>
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
            
            {data.education.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 9, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>EDUCATION</div>
                {data.education.map(ed => (
                  <div key={ed.id} style={{ fontSize: 10, marginBottom: 6 }}>
                    <div style={{ fontWeight: 600 }}>{ed.institution}</div>
                    <div style={{ color: "#78716c" }}>{ed.degree}{ed.field ? `, ${ed.field}` : ""}</div>
                    <div style={{ fontSize: 8.5, color: "#a8a29e" }}>{ed.start}–{ed.end}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE #32 — ASYMMETRIC
// ============================================================
export const AsymmetricTemplate = ({ data, accent }) => {
  const p = data.personal;
  return (
    <div className="w-full h-full bg-white" style={{ fontFamily: "'Inter', sans-serif", padding: "40px 48px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 32, marginBottom: 28 }}>
        <div>
          <div style={{ fontSize: 32, fontWeight: 800, color: "#1c1917", letterSpacing: -1 }}>{p.fullName || "Your Name"}</div>
          <div style={{ fontSize: 13, color: accent, fontWeight: 600, marginTop: 2 }}>{p.title}</div>
          <div style={{ fontSize: 10.5, color: "#78716c", marginTop: 6 }}>{p.location}</div>
        </div>
        <div style={{ textAlign: "right", paddingTop: 8 }}>
          <div style={{ fontSize: 10, lineHeight: 1.8, color: "#57534e" }}>
            {p.email && <div>{p.email}</div>}
            {p.phone && <div>{p.phone}</div>}
            {p.website && <div>{p.website}</div>}
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: 32 }}>
        <div>
          {data.summary && (
            <div style={{ marginBottom: 24, padding: "16px 20px", background: "#fafaf9", borderLeft: `3px solid ${accent}` }}>
              <p style={{ fontSize: 10.5, lineHeight: 1.6, color: "#44403c" }}>{data.summary}</p>
            </div>
          )}
          
          {data.experience.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 12 }}>EXPERIENCE</div>
              {data.experience.map(e => (
                <div key={e.id} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid #f0efec" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{e.position}</div>
                    <div style={{ fontSize: 9, color: "#a8a29e" }}>{e.start}–{e.current ? "Now" : e.end}</div>
                  </div>
                  <div style={{ fontSize: 10.5, color: accent, fontWeight: 600 }}>{e.company}</div>
                  <ul style={{ paddingLeft: 14, marginTop: 4 }}>
                    {e.achievements.slice(0, 2).map((a, i) => (
                      <li key={i} style={{ fontSize: 9.5, lineHeight: 1.5, listStyle: "disc" }}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {data.skills.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 8 }}>SKILLS</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {data.skills.map(s => (
                  <span key={s.id} style={{ fontSize: 9.5, background: `${accent}10`, color: accent, padding: "3px 10px", borderRadius: 3 }}>
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {data.education.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 8 }}>EDUCATION</div>
              {data.education.map(ed => (
                <div key={ed.id} style={{ fontSize: 10, marginBottom: 6 }}>
                  <div style={{ fontWeight: 600 }}>{ed.institution}</div>
                  <div style={{ color: "#78716c" }}>{ed.degree}</div>
                </div>
              ))}
            </div>
          )}
          
          {data.projects.length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 8 }}>PROJECTS</div>
              {data.projects.map(pr => (
                <div key={pr.id} style={{ marginBottom: 8 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 600 }}>{pr.name}</div>
                  <div style={{ fontSize: 9, color: "#78716c" }}>{pr.description}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE #33 — DARK MODE
// ============================================================
export const DarkModeTemplate = ({ data, accent }) => {
  const p = data.personal;
  return (
    <div className="w-full h-full" style={{ 
      fontFamily: "'Inter', sans-serif", 
      background: "#0f0e0d", 
      color: "#e7e5e4",
      padding: "44px 52px"
    }}>
      <div style={{ borderBottom: `2px solid ${accent}40`, paddingBottom: 20, marginBottom: 24 }}>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>{p.fullName || "Your Name"}</div>
        <div style={{ fontSize: 13, color: accent, fontWeight: 600, marginTop: 2 }}>{p.title}</div>
        <div style={{ fontSize: 10, color: "#78716c", marginTop: 8, display: "flex", gap: 16 }}>
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 40 }}>
        <div>
          {data.summary && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>SUMMARY</div>
              <p style={{ fontSize: 10.5, lineHeight: 1.6, color: "#d6d3d1" }}>{data.summary}</p>
            </div>
          )}
          
          {data.experience.length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 10 }}>EXPERIENCE</div>
              {data.experience.map(e => (
                <div key={e.id} style={{ marginBottom: 14, borderLeft: `2px solid ${accent}40`, paddingLeft: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div style={{ fontSize: 11.5, fontWeight: 600 }}>{e.position}</div>
                    <div style={{ fontSize: 9, color: "#78716c" }}>{e.start}–{e.current ? "Now" : e.end}</div>
                  </div>
                  <div style={{ fontSize: 10, color: accent }}>{e.company}</div>
                  <ul style={{ paddingLeft: 14, marginTop: 4 }}>
                    {e.achievements.slice(0, 2).map((a, i) => (
                      <li key={i} style={{ fontSize: 9.5, lineHeight: 1.5, color: "#a8a29e", listStyle: "disc" }}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {data.skills.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>SKILLS</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {data.skills.map(s => (
                  <span key={s.id} style={{ fontSize: 9, border: `1px solid ${accent}40`, color: "#d6d3d1", padding: "3px 10px", borderRadius: 3 }}>
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}
          
          {data.education.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>EDUCATION</div>
              {data.education.map(ed => (
                <div key={ed.id} style={{ fontSize: 10, marginBottom: 6 }}>
                  <div style={{ fontWeight: 600, color: "#e7e5e4" }}>{ed.institution}</div>
                  <div style={{ color: "#78716c" }}>{ed.degree}{ed.field ? `, ${ed.field}` : ""}</div>
                </div>
              ))}
            </div>
          )}
          
          {data.certifications.length > 0 && (
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: accent, letterSpacing: 2, marginBottom: 6 }}>CERTIFICATIONS</div>
              {data.certifications.map(c => (
                <div key={c.id} style={{ fontSize: 9.5, color: "#a8a29e", marginBottom: 4 }}>• {c.name}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE #34 — SPLIT HEADER
// ============================================================
export const SplitHeaderTemplate = ({ data, accent }) => {
  const p = data.personal;
  return (
    <div className="w-full h-full bg-white" style={{ fontFamily: "'Inter', sans-serif", padding: 0 }}>
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr", 
        background: accent, 
        color: "#fff",
        padding: "32px 44px"
      }}>
        <div>
          <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>{p.fullName || "Your Name"}</div>
          <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.9, marginTop: 2 }}>{p.title}</div>
        </div>
        <div style={{ textAlign: "right", fontSize: 10.5, lineHeight: 1.8, opacity: 0.9, alignSelf: "center" }}>
          {p.email && <div>{p.email}</div>}
          {p.phone && <div>{p.phone}</div>}
          {p.location && <div>{p.location}</div>}
          {p.website && <div>{p.website}</div>}
        </div>
      </div>

      <div style={{ padding: "28px 44px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: 32 }}>
          <div>
            {data.summary && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 4 }}>PROFILE</div>
                <p style={{ fontSize: 10.5, lineHeight: 1.6, color: "#44403c" }}>{data.summary}</p>
              </div>
            )}
            
            {data.experience.length > 0 && (
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 8 }}>EXPERIENCE</div>
                {data.experience.map(e => (
                  <div key={e.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <div style={{ fontSize: 11.5, fontWeight: 700 }}>{e.position}</div>
                      <div style={{ fontSize: 9, color: "#a8a29e" }}>{e.start}–{e.current ? "Now" : e.end}</div>
                    </div>
                    <div style={{ fontSize: 10, color: accent, fontWeight: 600 }}>{e.company}</div>
                    <ul style={{ paddingLeft: 14, marginTop: 3 }}>
                      {e.achievements.slice(0, 1).map((a, i) => (
                        <li key={i} style={{ fontSize: 9.5, lineHeight: 1.5, listStyle: "disc" }}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            {data.skills.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 6 }}>SKILLS</div>
                {data.skills.map(s => (
                  <div key={s.id} style={{ marginBottom: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10 }}>
                      <span>{s.name}</span>
                      <span style={{ color: "#a8a29e" }}>{s.level}/5</span>
                    </div>
                    <div style={{ height: 3, background: "#f0efec", borderRadius: 3 }}>
                      <div style={{ height: 3, width: `${s.level * 20}%`, background: accent, borderRadius: 3 }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {data.education.length > 0 && (
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 6 }}>EDUCATION</div>
                {data.education.map(ed => (
                  <div key={ed.id} style={{ fontSize: 10, marginBottom: 6 }}>
                    <div style={{ fontWeight: 600 }}>{ed.institution}</div>
                    <div style={{ color: "#78716c" }}>{ed.degree}{ed.field ? `, ${ed.field}` : ""}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================
// TEMPLATE #35 — BENTO
// ============================================================
export const BentoTemplate = ({ data, accent }) => {
  const p = data.personal;
  return (
    <div className="w-full h-full bg-white" style={{ fontFamily: "'Inter', sans-serif", padding: "32px 36px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr 1fr", gap: 12, marginBottom: 12 }}>
        <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1c1917" }}>{p.fullName || "Your Name"}</div>
          <div style={{ fontSize: 10, color: accent, fontWeight: 600 }}>{p.title}</div>
        </div>
        <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
          <div style={{ fontSize: 9, color: "#78716c", lineHeight: 1.6 }}>
            {p.email && <div>✉ {p.email}</div>}
            {p.phone && <div>☏ {p.phone}</div>}
            {p.location && <div>⌂ {p.location}</div>}
          </div>
        </div>
        <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
          {p.github && <div style={{ fontSize: 9, color: "#78716c" }}>🐙 {p.github}</div>}
          {p.linkedin && <div style={{ fontSize: 9, color: "#78716c" }}>🔗 {p.linkedin}</div>}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 12, marginBottom: 12 }}>
        {data.summary && (
          <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 4 }}>SUMMARY</div>
            <p style={{ fontSize: 10, lineHeight: 1.5, color: "#44403c" }}>{data.summary}</p>
          </div>
        )}
        
        {data.skills.length > 0 && (
          <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 4 }}>SKILLS</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {data.skills.slice(0, 6).map(s => (
                <span key={s.id} style={{ fontSize: 9, background: `${accent}15`, color: accent, padding: "2px 8px", borderRadius: 3 }}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {data.experience.length > 0 && (
          <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 6 }}>EXPERIENCE</div>
            {data.experience.slice(0, 2).map(e => (
              <div key={e.id} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 10.5, fontWeight: 600 }}>{e.position}</div>
                <div style={{ fontSize: 9, color: accent }}>{e.company}</div>
                <div style={{ fontSize: 8.5, color: "#a8a29e" }}>{e.start}–{e.current ? "Now" : e.end}</div>
              </div>
            ))}
          </div>
        )}
        
        {data.projects.length > 0 && (
          <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}` }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 6 }}>PROJECTS</div>
            {data.projects.slice(0, 2).map(pr => (
              <div key={pr.id} style={{ marginBottom: 6 }}>
                <div style={{ fontSize: 10, fontWeight: 600 }}>{pr.name}</div>
                <div style={{ fontSize: 9, color: "#78716c" }}>{pr.description}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {data.education.length > 0 && (
        <div style={{ background: "#fafaf9", padding: "14px 16px", borderRadius: 8, borderBottom: `3px solid ${accent}`, marginTop: 12 }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "#78716c", letterSpacing: 2, marginBottom: 4 }}>EDUCATION</div>
          {data.education.map(ed => (
            <div key={ed.id} style={{ fontSize: 10, display: "inline-block", marginRight: 16 }}>
              <span style={{ fontWeight: 600 }}>{ed.institution}</span>
              <span style={{ color: "#78716c" }}> — {ed.degree}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================
// TEMPLATE #36 — VERTICAL TIMELINE
// ============================================================
export const VerticalTimelineTemplate = ({ data, accent }) => {
  const p = data.personal;
  const events = [
    ...data.experience.map(e => ({ type: "work", date: `${e.start}–${e.current ? "Now" : e.end}`, title: e.position, sub: e.company, body: e.achievements.join(" · ") })),
    ...data.education.map(ed => ({ type: "edu", date: `${ed.start}–${ed.end}`, title: ed.degree, sub: ed.institution, body: ed.description }))
  ];

  return (
    <div className="w-full h-full bg-white" style={{ fontFamily: "'Inter', sans-serif", padding: "40px 46px" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 26, fontWeight: 700, color: "#1c1917" }}>{p.fullName || "Your Name"}</div>
        <div style={{ fontSize: 12, color: accent, fontWeight: 600 }}>{p.title}</div>
        <div style={{ fontSize: 9.5, color: "#78716c", marginTop: 4, display: "flex", gap: 12 }}>
          {p.email && <span>{p.email}</span>}
          {p.phone && <span>{p.phone}</span>}
          {p.location && <span>{p.location}</span>}
        </div>
      </div>

      {data.summary && (
        <div style={{ marginBottom: 20, padding: "12px 16px", background: "#fafaf9", borderRadius: 6 }}>
          <p style={{ fontSize: 10.5, lineHeight: 1.6, color: "#44403c" }}>{data.summary}</p>
        </div>
      )}

      <div style={{ position: "relative", paddingLeft: 24 }}>
        <div style={{ position: "absolute", left: 4, top: 4, bottom: 4, width: 2, background: `${accent}30` }} />
        {events.map((ev, i) => (
          <div key={i} style={{ position: "relative", marginBottom: 16 }}>
            <div style={{ 
              position: "absolute", 
              left: -20, top: 3, 
              width: 10, height: 10, 
              borderRadius: "50%", 
              background: ev.type === "work" ? accent : "#a8a29e",
              border: `2px solid ${ev.type === "work" ? accent : "#a8a29e"}`,
              boxShadow: `0 0 0 2px ${ev.type === "work" ? accent : "#a8a29e"}22`
            }} />
            <div style={{ fontSize: 9, color: "#a8a29e", fontFamily: "'JetBrains Mono', monospace", marginBottom: 2 }}>{ev.date}</div>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: "#1c1917" }}>{ev.title}</div>
            <div style={{ fontSize: 10.5, color: accent, fontWeight: 600 }}>{ev.sub}</div>
            <div style={{ fontSize: 9.5, lineHeight: 1.5, color: "#57534e", marginTop: 2 }}>{ev.body}</div>
          </div>
        ))}
      </div>

      {data.skills.length > 0 && (
        <div style={{ marginTop: 12, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {data.skills.map(s => (
            <span key={s.id} style={{ fontSize: 9, background: `${accent}12`, color: accent, padding: "2px 10px", borderRadius: 20 }}>{s.name}</span>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================
// TEMPLATE #37 — ONE-LINE
// ============================================================
export const OneLineTemplate = ({ data }) => {
  const p = data.personal;
  return (
    <div className="w-full h-full bg-white" style={{ fontFamily: "'Inter', sans-serif", padding: "32px 40px", fontSize: 10.5 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #d6d3d1", paddingBottom: 8, marginBottom: 12 }}>
        <div>
          <span style={{ fontSize: 18, fontWeight: 700, color: "#1c1917" }}>{p.fullName || "Your Name"}</span>
          <span style={{ marginLeft: 12, color: "#78716c" }}>{p.title}</span>
        </div>
        <div style={{ fontSize: 9, color: "#78716c" }}>
          {[p.email, p.phone, p.location].filter(Boolean).join(" · ")}
        </div>
      </div>

      {data.summary && (
        <p style={{ fontSize: 10, lineHeight: 1.5, color: "#57534e", marginBottom: 12 }}>{data.summary}</p>
      )}

      {data.experience.length > 0 && (
        <div style={{ marginBottom: 10 }}>
          <div style={{ fontWeight: 700, fontSize: 10, color: "#78716c", letterSpacing: 1, marginBottom: 4 }}>EXPERIENCE</div>
          {data.experience.map(e => (
            <div key={e.id} style