export const emptyPersonal = () => ({
  fullName: '', jobTitle: '', email: '', phone: '', location: '', website: '', linkedin: '', github: '',
});
export const emptyResumeData = () => ({
  personal: emptyPersonal(), summary: '', experience: [], education: [], skills: [],
  projects: [], certifications: [], languages: [], awards: [], interests: [], references: [],
});
export const createEmptyResume = (overrides = {}) => ({
  id: crypto.randomUUID ? crypto.randomUUID() : `r-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  name: 'Untitled Resume', templateId: 'universal-professional', accent: '#176B5B',
  data: emptyResumeData(), updatedAt: Date.now(), createdAt: Date.now(), ...overrides,
});
export const SAMPLE_DATA = {
  personal: {
    fullName: 'Sarah Ahmed', jobTitle: 'Software Engineer', email: 'sarah.ahmed@email.com',
    phone: '+1 (555) 234-5678', location: 'San Francisco, CA', website: 'sarahahmed.dev',
    linkedin: 'linkedin.com/in/sarahahmed', github: 'github.com/sarahahmed',
  },
  summary: 'Product-minded software engineer with 5+ years building scalable web applications. Passionate about clean architecture, user experience, and mentoring junior developers. Led teams that shipped features used by millions.',
  experience: [
    { id: 'exp1', position: 'Senior Software Engineer', company: 'Nexus Labs', location: 'San Francisco, CA', start: '2021-03', end: '', current: true,
      achievements: ['Reduced page load time by 35% by redesigning the frontend data-fetching layer', 'Led a team of 4 engineers to deliver a new billing platform serving 200k+ users', 'Introduced automated testing that cut production bugs by 40%'] },
    { id: 'exp2', position: 'Software Engineer', company: 'BrightPath Inc.', location: 'Remote', start: '2018-06', end: '2021-02', current: false,
      achievements: ['Built real-time collaboration features used by 50k monthly active users', 'Migrated legacy REST APIs to GraphQL, improving client performance by 25%'] },
  ],
  education: [{ id: 'edu1', degree: 'B.S. Computer Science', institution: 'University of California, Berkeley', location: 'Berkeley, CA', start: '2014-09', end: '2018-05', details: "GPA 3.8 · Dean's List" }],
  skills: [
    { id: 'sk1', name: 'JavaScript / TypeScript', category: 'Languages', level: 'Expert' },
    { id: 'sk2', name: 'React', category: 'Frontend', level: 'Expert' },
    { id: 'sk3', name: 'Node.js', category: 'Backend', level: 'Advanced' },
    { id: 'sk4', name: 'PostgreSQL', category: 'Backend', level: 'Advanced' },
    { id: 'sk5', name: 'System Design', category: 'Architecture', level: 'Advanced' },
    { id: 'sk6', name: 'AWS', category: 'Cloud', level: 'Intermediate' },
  ],
  projects: [{ id: 'pr1', name: 'TaskFlow', tech: 'React, Node.js, PostgreSQL, WebSockets', description: 'Open-source project management tool with real-time collaboration. 2.4k GitHub stars.', url: 'https://taskflow.app', github: 'https://github.com/sarahahmed/taskflow' }],
  certifications: [{ id: 'cf1', name: 'AWS Solutions Architect – Associate', issuer: 'Amazon Web Services', date: '2023-06' }],
  languages: [{ id: 'ln1', name: 'English', level: 'Native' }, { id: 'ln2', name: 'Urdu', level: 'Fluent' }],
  awards: ['Employee of the Year 2022 – Nexus Labs', 'Hackathon Winner – SF Tech Week 2020'],
  interests: ['Open source', 'Technical writing', 'Hiking'],
  references: ['Available upon request'],
};
export const SECTION_META = {
  personal: { label: 'Personal', help: 'Start with the basics. Add your name, job title and contact information.' },
  summary: { label: 'Summary', help: 'Give employers a quick introduction. Aim for 2–4 sentences describing your experience and value.' },
  experience: { label: 'Experience', help: 'Focus on results, not just responsibilities. Use measurable achievements whenever possible.', emptyTitle: 'Your career story starts here.', emptyBody: 'Add your first role and highlight the impact you made.' },
  education: { label: 'Education', help: 'Add your degree, institution and graduation dates.', emptyTitle: 'Add your education', emptyBody: 'Include degrees, certifications in progress, or relevant coursework.' },
  skills: { label: 'Skills', help: "Add skills that are relevant to the jobs you're targeting.", emptyTitle: 'Showcase your skills', emptyBody: 'List technical and soft skills that match your target roles.' },
  projects: { label: 'Projects', help: "Show what you've actually built. Include technologies and measurable outcomes when possible.", emptyTitle: "Show what you've built", emptyBody: 'Projects are especially valuable for students and early-career candidates.' },
  certifications: { label: 'Certifications', help: 'Professional certifications that validate your expertise.', emptyTitle: 'Add certifications', emptyBody: 'Include relevant professional credentials and their issuing organizations.' },
  languages: { label: 'Languages', help: 'Languages you speak and your proficiency level.', emptyTitle: 'Add languages', emptyBody: 'List languages and proficiency (Native, Fluent, Intermediate, Basic).' },
  awards: { label: 'Awards', help: 'Recognition, honors, and notable achievements.', emptyTitle: 'Add awards & honors', emptyBody: 'Scholarships, competitions, company awards, or publications.' },
  interests: { label: 'Interests', help: 'Optional personal interests that can humanize your resume.', emptyTitle: 'Add interests', emptyBody: 'Hobbies or activities that show personality (keep them professional).' },
  references: { label: 'References', help: 'Usually "Available upon request" is enough.', emptyTitle: 'Add references note', emptyBody: 'Most resumes simply state that references are available upon request.' },
};
export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
export function computeCompleteness(data) {
  if (!data) return { percent: 0, next: [] };
  let score = 0; const next = [];
  const p = data.personal || {};
  if (p.fullName?.trim()) score += 12; else next.push('Add your full name');
  if (p.email?.trim()) score += 8; else next.push('Add your email');
  if (p.jobTitle?.trim()) score += 6; else next.push('Add a job title');
  if (p.phone?.trim() || p.location?.trim()) score += 4;
  if (data.summary?.trim()) score += 12; else next.push('Write a professional summary');
  if ((data.experience || []).length > 0) score += 20; else next.push('Add your work experience');
  if ((data.education || []).length > 0) score += 12; else next.push('Add education');
  if ((data.skills || []).length >= 3) score += 12; else if ((data.skills || []).length > 0) { score += 6; next.push('Add 2 more skills'); } else next.push('Add skills');
  if ((data.projects || []).length > 0) score += 8; else next.push('Add a project');
  if ((data.certifications || []).length > 0) score += 3;
  if ((data.languages || []).length > 0) score += 3;
  return { percent: Math.min(100, score), next: next.slice(0, 3) };
}
export function computeAtsHints(data) {
  const good = []; const improve = [];
  const p = data?.personal || {};
  if (p.fullName && p.email) good.push('Contact information'); else improve.push('Add complete contact information');
  if (data?.summary?.trim()) good.push('Professional summary'); else improve.push('Add a professional summary');
  if ((data?.experience || []).length) good.push('Work experience section'); else improve.push('Add work experience');
  if ((data?.skills || []).length >= 3) good.push('Skills listed'); else improve.push('Add more job-specific keywords in skills');
  const hasMetrics = (data?.experience || []).some(e => (e.achievements || []).some(a => /\d+%|\d+x|\$\d+|\d+ (users|customers|projects)/i.test(a)));
  if (hasMetrics) good.push('Measurable achievements'); else improve.push('Add measurable achievements (numbers, %)');
  return { good, improve };
}
export function uid() {
  return crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}
export function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }
export function dataEqual(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
