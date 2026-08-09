import React, { useState, useEffect, useCallback, useRef, useMemo, Component } from 'react';
import {
  Plus, Undo2, Redo2, Printer, Maximize2, Minimize2, ZoomIn, ZoomOut,
  LayoutTemplate, Settings2, Trash2, Copy, Pencil, X, Check, ChevronRight,
  Star, Search, Home, FileText, Eye, Sparkles, Download, ArrowLeft, Menu
} from 'lucide-react';
import './App.css';
import {
  emptyResumeData, createEmptyResume, SAMPLE_DATA, SECTION_META,
  LEVELS, computeCompleteness, computeAtsHints, uid, deepClone, dataEqual
} from './utils/data';
import { loadStore, saveStore } from './hooks/useLocalStorage';
import { TEMPLATE_REGISTRY, getTemplate } from './templates/templates';

const MAX_HISTORY = 50;
const SECTIONS = Object.keys(SECTION_META);

class PreviewErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch() {}
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 32, textAlign: 'center', color: '#52605B' }}>
          <p style={{ fontWeight: 600, marginBottom: 8 }}>Preview unavailable</p>
          <p style={{ fontSize: 13, marginBottom: 16 }}>Something went wrong while rendering this template.</p>
          <button className="btn btn-secondary btn-sm" onClick={() => this.setState({ hasError: false })}>Try Again</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Modal({ open, title, children, onClose, actions }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={title}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {title && <h2>{title}</h2>}
        {children}
        {actions && <div className="modal-actions">{actions}</div>}
      </div>
    </div>
  );
}

function BrandMark({ size = 28 }) {
  return (
    <div className="brand-mark" style={{ width: size, height: size }} aria-hidden>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 16 16" fill="none">
        <path d="M2 3h12v1.8H2V3zm0 3.5h9v1.8H2V6.5zm0 3.5h10.5v1.8H2V10z" fill="#fff"/>
        <circle cx="13" cy="12.5" r="2.2" fill="#2A9D7F"/>
      </svg>
    </div>
  );
}

function SimpleTextListForm({ data, update, sectionKey, addLabel, emptyTitle, emptyBody, placeholder }) {
  const items = Array.isArray(data?.[sectionKey]) ? data[sectionKey] : [];
  const setItems = (next) => update({ ...data, [sectionKey]: next });
  return (
    <div>
      {items.length === 0 ? (
        <div className="empty-state">
          <h3>{emptyTitle}</h3>
          <p>{emptyBody}</p>
          <button className="btn btn-primary btn-sm" onClick={() => setItems([''])}>
            <Plus size={14} /> {addLabel}
          </button>
        </div>
      ) : (
        <>
          {items.map((item, idx) => (
            <div key={idx} className="item-card" style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                style={{ flex: 1, padding: '7px 10px', border: '1px solid var(--border)', borderRadius: 7 }}
                value={item}
                placeholder={placeholder}
                onChange={(e) => {
                  const next = [...items];
                  next[idx] = e.target.value;
                  setItems(next);
                }}
                aria-label={`${sectionKey} ${idx + 1}`}
              />
              <button className="btn btn-icon btn-ghost" aria-label="Remove" onClick={() => setItems(items.filter((_, i) => i !== idx))}>
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          <button className="btn btn-secondary btn-sm" style={{ marginTop: 4 }} onClick={() => setItems([...items, ''])}>
            <Plus size={14} /> {addLabel}
          </button>
        </>
      )}
    </div>
  );
}

export default function App() {
  const initial = useMemo(() => {
    const stored = loadStore();
    if (stored?.resumes?.length) {
      return {
        resumes: stored.resumes,
        activeId: stored.activeId || stored.resumes[0]?.id || null,
        favorites: stored.favorites || [],
        view: stored.activeId ? 'editor' : 'dashboard',
      };
    }
    return { resumes: [], activeId: null, favorites: [], view: 'dashboard' };
  }, []);

  const [resumes, setResumes] = useState(initial.resumes);
  const [activeId, setActiveId] = useState(initial.activeId);
  const [favorites, setFavorites] = useState(initial.favorites);
  const [view, setView] = useState(initial.view);
  const [section, setSection] = useState('personal');
  const [mobileTab, setMobileTab] = useState('edit');
  const [zoom, setZoom] = useState(0.65);
  const [fullscreen, setFullscreen] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [saveStatus, setSaveStatus] = useState('idle');
  const [dialog, setDialog] = useState(null);
  const [templateSearch, setTemplateSearch] = useState('');
  const [templateCat, setTemplateCat] = useState('All');
  const [showAtsOnly, setShowAtsOnly] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);

  const historyRef = useRef([]);
  const historyIdxRef = useRef(-1);
  const [, setHistoryTick] = useState(0);

  const activeResume = resumes.find((r) => r.id === activeId) || null;
  const resumeData = activeResume?.data || emptyResumeData();

  useEffect(() => {
    setSaveStatus('saving');
    const t = setTimeout(() => {
      saveStore({ resumes, activeId, favorites });
      setSaveStatus('saved');
    }, 500);
    return () => clearTimeout(t);
  }, [resumes, activeId, favorites]);

  const pushHistory = useCallback((data) => {
    const hist = historyRef.current;
    const idx = historyIdxRef.current;
    if (idx >= 0 && dataEqual(hist[idx], data)) return;
    const next = hist.slice(0, idx + 1);
    next.push(deepClone(data));
    if (next.length > MAX_HISTORY) next.shift();
    historyRef.current = next;
    historyIdxRef.current = next.length - 1;
    setHistoryTick((t) => t + 1);
  }, []);

  const resetHistory = useCallback((data) => {
    historyRef.current = [deepClone(data)];
    historyIdxRef.current = 0;
    setHistoryTick((t) => t + 1);
  }, []);

  const canUndo = historyIdxRef.current > 0;
  const canRedo = historyIdxRef.current < historyRef.current.length - 1;

  const undo = useCallback(() => {
    if (historyIdxRef.current <= 0) return;
    historyIdxRef.current -= 1;
    const data = deepClone(historyRef.current[historyIdxRef.current]);
    setResumes((prev) => prev.map((r) => r.id === activeId ? { ...r, data, updatedAt: Date.now() } : r));
    setHistoryTick((t) => t + 1);
  }, [activeId]);

  const redo = useCallback(() => {
    if (historyIdxRef.current >= historyRef.current.length - 1) return;
    historyIdxRef.current += 1;
    const data = deepClone(historyRef.current[historyIdxRef.current]);
    setResumes((prev) => prev.map((r) => r.id === activeId ? { ...r, data, updatedAt: Date.now() } : r));
    setHistoryTick((t) => t + 1);
  }, [activeId]);

  useEffect(() => {
    const handler = (e) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;
      if (e.key === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      if ((e.key === 'z' && e.shiftKey) || e.key === 'y') { e.preventDefault(); redo(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [undo, redo]);

  useEffect(() => {
    if (activeResume) resetHistory(activeResume.data);
  }, [activeId]); // eslint-disable-line react-hooks/exhaustive-deps

  const updateData = useCallback((updater) => {
    setResumes((prev) => prev.map((r) => {
      if (r.id !== activeId) return r;
      const nextData = typeof updater === 'function' ? updater(r.data) : updater;
      pushHistory(nextData);
      return { ...r, data: nextData, updatedAt: Date.now() };
    }));
  }, [activeId, pushHistory]);

  const updateResumeMeta = useCallback((patch) => {
    setResumes((prev) => prev.map((r) => r.id === activeId ? { ...r, ...patch, updatedAt: Date.now() } : r));
  }, [activeId]);

  const createResume = (mode = 'blank') => {
    let data = emptyResumeData();
    let name = 'Untitled Resume';
    if (mode === 'sample') {
      data = deepClone(SAMPLE_DATA);
      name = 'Sample Resume — Sarah Ahmed';
    }
    const resume = createEmptyResume({ name, data, templateId: 'universal-professional' });
    setResumes((prev) => [resume, ...prev]);
    setActiveId(resume.id);
    setView('editor');
    setSection('personal');
    setShowWelcome(mode === 'blank');
    resetHistory(data);
  };

  const openResume = (id) => {
    setActiveId(id);
    setView('editor');
    setSection('personal');
    setShowWelcome(false);
  };

  const deleteResume = (id) => {
    setResumes((prev) => {
      const next = prev.filter((r) => r.id !== id);
      if (activeId === id) {
        setActiveId(next[0]?.id || null);
        setView(next.length ? 'editor' : 'dashboard');
      }
      return next;
    });
    setDialog(null);
  };

  const duplicateResume = (id) => {
    const src = resumes.find((r) => r.id === id);
    if (!src) return;
    const copy = createEmptyResume({
      name: `${src.name} (Copy)`,
      data: deepClone(src.data),
      templateId: src.templateId,
      accent: src.accent,
    });
    setResumes((prev) => [copy, ...prev]);
  };

  const renameResume = (id, name) => {
    setResumes((prev) => prev.map((r) => r.id === id ? { ...r, name: name.trim() || r.name, updatedAt: Date.now() } : r));
    setDialog(null);
  };

  const addSample = () => { if (activeId) updateData(deepClone(SAMPLE_DATA)); };
  const clearResume = () => { if (activeId) { updateData(emptyResumeData()); setDialog(null); } };

  const switchTemplate = (templateId) => {
    const tpl = getTemplate(templateId);
    updateResumeMeta({ templateId, accent: tpl.defaultAccent || '#176B5B' });
    setView('editor');
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handlePrint = () => {
    // Temporarily remove scale so print layout matches real A4 (avoids blank/clipped pages)
    const el = document.getElementById('resumemint-print-area');
    const prev = el ? el.style.transform : '';
    if (el) el.style.transform = 'none';
    const restore = () => {
      if (el) el.style.transform = prev;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    // Fallback restore if afterprint does not fire
    setTimeout(restore, 1000);
    window.print();
  };

  const completeness = useMemo(() => computeCompleteness(resumeData), [resumeData]);
  const atsHints = useMemo(() => computeAtsHints(resumeData), [resumeData]);

  const sectionDone = useCallback((key) => {
    const d = resumeData;
    if (key === 'personal') return !!(d.personal?.fullName && d.personal?.email);
    if (key === 'summary') return !!d.summary?.trim();
    if (['experience', 'education', 'skills', 'projects', 'certifications', 'languages'].includes(key)) {
      return (d[key] || []).length > 0;
    }
    if (['awards', 'interests', 'references'].includes(key)) {
      return (d[key] || []).length > 0 && (d[key] || []).some((x) => String(x).trim());
    }
    return false;
  }, [resumeData]);

  const filteredTemplates = useMemo(() => {
    let list = TEMPLATE_REGISTRY;
    if (templateCat !== 'All' && templateCat !== 'Favorites') list = list.filter((t) => t.category === templateCat);
    if (showAtsOnly) list = list.filter((t) => t.ats);
    if (templateSearch.trim()) {
      const q = templateSearch.toLowerCase();
      list = list.filter((t) =>
        t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [templateSearch, templateCat, showAtsOnly]);

  const categories = useMemo(() => ['All', ...new Set(TEMPLATE_REGISTRY.map((t) => t.category))], []);

  const tpl = getTemplate(activeResume?.templateId);
  const TemplateComponent = tpl.Component;

  if (fullscreen && activeResume) {
    return (
      <div className="fs-preview">
        <div className="fs-toolbar">
          <button className="btn btn-ghost btn-sm" style={{ color: '#fff' }} onClick={() => setFullscreen(false)}>
            <Minimize2 size={16} /> Exit fullscreen
          </button>
          <div style={{ flex: 1 }} />
          <button className="btn btn-ghost btn-sm" style={{ color: '#fff' }} onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))} aria-label="Zoom out"><ZoomOut size={16} /></button>
          <span style={{ fontSize: 12, opacity: 0.7 }}>{Math.round(zoom * 100)}%</span>
          <button className="btn btn-ghost btn-sm" style={{ color: '#fff' }} onClick={() => setZoom((z) => Math.min(1.2, z + 0.1))} aria-label="Zoom in"><ZoomIn size={16} /></button>
          <button className="btn btn-secondary btn-sm" onClick={handlePrint}><Printer size={15} /> Print / PDF</button>
        </div>
        <div className="fs-body">
          <div id="resumemint-print-area" className="resume-paper" style={{ transform: `scale(${zoom})` }}>
            <PreviewErrorBoundary>
              <TemplateComponent data={resumeData} accent={activeResume.accent || tpl.defaultAccent} />
            </PreviewErrorBoundary>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  if (view === 'dashboard') {
    return (
      <div className="app-shell">
        <div className="dashboard">
          <header className="dash-header">
            <div className="brand">
              <BrandMark size={36} />
              <div>
                <div className="brand-name">ResumeMint</div>
                <div className="brand-tag">Craft your career. Mint your resume.</div>
              </div>
            </div>
            <button className="btn btn-primary btn-lg" onClick={() => setView('create')}>
              <Plus size={18} /> Create Resume
            </button>
          </header>

          {resumes.length === 0 ? (
            <div className="dash-empty">
              <h2>Your career story starts here.</h2>
              <p>Create your first resume in a few minutes. Choose a template, fill in your information, and export a polished PDF.</p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-primary btn-lg" onClick={() => setView('create')}><Plus size={18} /> Create Resume</button>
                <button className="btn btn-secondary btn-lg" onClick={() => setView('templates')}><LayoutTemplate size={16} /> Explore Templates</button>
              </div>
            </div>
          ) : (
            <>
              <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 14 }}>My Resumes</h2>
              <div className="resume-grid">
                {resumes.map((r) => {
                  const comp = computeCompleteness(r.data);
                  const t = getTemplate(r.templateId);
                  return (
                    <div key={r.id} className="resume-card">
                      <div className="resume-card-preview" onClick={() => openResume(r.id)} style={{ cursor: 'pointer' }}>
                        <div style={{ transform: 'scale(0.22)', transformOrigin: 'top center', width: 210, pointerEvents: 'none' }}>
                          <PreviewErrorBoundary>
                            <t.Component data={r.data} accent={r.accent || t.defaultAccent} />
                          </PreviewErrorBoundary>
                        </div>
                      </div>
                      <div className="resume-card-body">
                        <div className="resume-card-name">{r.name}</div>
                        <div className="resume-card-meta">
                          {t.name} · {comp.percent}% complete<br />
                          Edited {new Date(r.updatedAt).toLocaleDateString()}
                        </div>
                        <div className="resume-card-actions">
                          <button className="btn btn-primary btn-sm" onClick={() => openResume(r.id)}>Open</button>
                          <button className="btn btn-secondary btn-sm" data-tooltip="Rename" aria-label="Rename"
                            onClick={() => setDialog({ type: 'rename', payload: { id: r.id, name: r.name } })}>
                            <Pencil size={13} />
                          </button>
                          <button className="btn btn-secondary btn-sm" data-tooltip="Duplicate" aria-label="Duplicate" onClick={() => duplicateResume(r.id)}>
                            <Copy size={13} />
                          </button>
                          <button className="btn btn-danger btn-sm" data-tooltip="Delete" aria-label="Delete"
                            onClick={() => setDialog({ type: 'delete', payload: { id: r.id, name: r.name } })}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        <Modal open={dialog?.type === 'delete'} title={`Delete "${dialog?.payload?.name}"?`} onClose={() => setDialog(null)}
          actions={<>
            <button className="btn btn-secondary" onClick={() => setDialog(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => deleteResume(dialog.payload.id)}>Delete Resume</button>
          </>}>
          <p>This resume will be permanently removed from this browser.</p>
        </Modal>

        <Modal open={dialog?.type === 'rename'} title="Rename resume" onClose={() => setDialog(null)}
          actions={<>
            <button className="btn btn-secondary" onClick={() => setDialog(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={() => {
              const input = document.getElementById('rename-input');
              renameResume(dialog.payload.id, input?.value || dialog.payload.name);
            }}>Save</button>
          </>}>
          <div className="field">
            <input id="rename-input" defaultValue={dialog?.payload?.name || ''} autoFocus
              onKeyDown={(e) => { if (e.key === 'Enter') renameResume(dialog.payload.id, e.target.value); }} />
          </div>
        </Modal>
      </div>
    );
  }

  // Create flow
  if (view === 'create') {
    return (
      <div className="app-shell">
        <div className="dashboard" style={{ maxWidth: 560 }}>
          <button className="btn btn-ghost btn-sm" style={{ marginBottom: 20 }} onClick={() => setView('dashboard')}>
            <ArrowLeft size={15} /> Back
          </button>
          <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 6 }}>How would you like to start?</h1>
          <p style={{ color: 'var(--secondary)', marginBottom: 28, fontSize: 14 }}>Pick the path that feels easiest. You can change everything later.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="card" style={{ padding: 20, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--border)' }} onClick={() => createResume('blank')}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Start Blank</div>
              <div style={{ fontSize: 13, color: 'var(--secondary)' }}>Start with an empty resume and fill in your own information.</div>
            </button>
            <button className="card" style={{ padding: 20, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--border)' }} onClick={() => createResume('sample')}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Use Sample Resume</div>
              <div style={{ fontSize: 13, color: 'var(--secondary)' }}>Explore ResumeMint with example content you can edit.</div>
            </button>
            <button className="card" style={{ padding: 20, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--border)' }} onClick={() => setView('templates')}>
              <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Choose a Template</div>
              <div style={{ fontSize: 13, color: 'var(--secondary)' }}>Start with a design, then add your information.</div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Template Studio
  if (view === 'templates') {
    return (
      <div className="app-shell">
        <div className="studio">
          <button className="btn btn-ghost btn-sm" style={{ marginBottom: 16 }} onClick={() => setView(activeId ? 'editor' : 'dashboard')}>
            <ArrowLeft size={15} /> Back
          </button>
          <div className="studio-header">
            <h1>Choose your resume design</h1>
            <p style={{ color: 'var(--secondary)', fontSize: 14 }}>You can change your template anytime. Your resume content will stay safe.</p>
          </div>
          <div style={{ background: 'var(--soft)', borderRadius: 10, padding: '14px 16px', marginBottom: 20, fontSize: 13 }}>
            <strong>Not sure which template to choose?</strong>
            <div style={{ marginTop: 6, color: 'var(--secondary)' }}>
              For most job applications:{' '}
              {TEMPLATE_REGISTRY.filter((t) => t.recommended).map((t) => (
                <span key={t.id} style={{ marginRight: 10 }}>✓ {t.name}</span>
              ))}
            </div>
          </div>
          <div className="studio-filters">
            <div style={{ position: 'relative', flex: 1, minWidth: 180, maxWidth: 280 }}>
              <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
              <input className="studio-search" style={{ paddingLeft: 32, width: '100%' }}
                placeholder="Search templates…" value={templateSearch}
                onChange={(e) => setTemplateSearch(e.target.value)} aria-label="Search templates" />
            </div>
            {categories.map((c) => (
              <button key={c} className={`chip ${templateCat === c ? 'active' : ''}`} onClick={() => setTemplateCat(c)}>{c}</button>
            ))}
            <button className={`chip ${showAtsOnly ? 'active' : ''}`} onClick={() => setShowAtsOnly((v) => !v)}>ATS-friendly</button>
            <button className={`chip ${templateCat === 'Favorites' ? 'active' : ''}`} onClick={() => setTemplateCat(templateCat === 'Favorites' ? 'All' : 'Favorites')}>
              <Star size={12} /> Favorites
            </button>
          </div>
          <div className="template-grid">
            {(templateCat === 'Favorites' ? filteredTemplates.filter((t) => favorites.includes(t.id)) : filteredTemplates).map((t) => {
              const selected = activeResume?.templateId === t.id;
              return (
                <div key={t.id} className={`template-card ${selected ? 'selected' : ''}`}>
                  <div className="template-preview-box">
                    <div style={{ transform: 'scale(0.28)', transformOrigin: 'top center', width: 210, pointerEvents: 'none' }}>
                      <PreviewErrorBoundary>
                        <t.Component data={SAMPLE_DATA} accent={t.defaultAccent} />
                      </PreviewErrorBoundary>
                    </div>
                  </div>
                  <div className="template-card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div className="template-card-name">{t.name}</div>
                      <button className="btn btn-icon btn-ghost" aria-label={favorites.includes(t.id) ? 'Unfavorite' : 'Favorite'}
                        onClick={() => toggleFavorite(t.id)} style={{ color: favorites.includes(t.id) ? '#B7791F' : undefined }}>
                        <Star size={15} fill={favorites.includes(t.id) ? '#B7791F' : 'none'} />
                      </button>
                    </div>
                    <div className="template-card-desc">{t.description}</div>
                    <div className="template-badges">
                      <span className="badge">{t.category}</span>
                      {t.ats && <span className="badge badge-ats">ATS</span>}
                    </div>
                    <button
                      className={`btn ${selected ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                      style={{ width: '100%' }}
                      onClick={() => {
                        if (!activeId) {
                          const resume = createEmptyResume({ templateId: t.id, accent: t.defaultAccent });
                          setResumes((prev) => [resume, ...prev]);
                          setActiveId(resume.id);
                          resetHistory(resume.data);
                        } else {
                          switchTemplate(t.id);
                        }
                        setView('editor');
                      }}
                    >
                      {selected ? '✓ Current template' : 'Use this template'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredTemplates.length === 0 && (
            <p style={{ textAlign: 'center', color: 'var(--muted)', padding: 32 }}>No templates match your filters.</p>
          )}
        </div>
      </div>
    );
  }

  if (!activeResume) {
    setView('dashboard');
    return null;
  }

  return (
    <div className="app-shell">
      <div className="editor-layout">
        <aside className="editor-sidebar">
          <div className="side-brand">
            <button className="btn btn-ghost btn-icon" aria-label="Dashboard" onClick={() => setView('dashboard')}>
              <Home size={18} />
            </button>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>ResumeMint</div>
              <div className={`save-status ${saveStatus === 'saved' ? 'saved' : ''}`}>
                {saveStatus === 'saving' ? 'Saving…' : saveStatus === 'saved' ? 'Saved' : ''}
              </div>
            </div>
          </div>
          <div className="side-progress">
            <div className="progress-label">Resume Progress</div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${completeness.percent}%` }} /></div>
            <div className="progress-pct">{completeness.percent}% Complete</div>
            {completeness.next.length > 0 && (
              <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 6 }}>Next: {completeness.next[0]}</div>
            )}
          </div>
          <nav className="section-nav" aria-label="Resume sections">
            {SECTIONS.map((key) => {
              const done = sectionDone(key);
              return (
                <button key={key}
                  className={`section-nav-item ${section === key ? 'active' : ''} ${done ? 'done' : ''}`}
                  onClick={() => { setSection(key); setMobileTab('edit'); }}>
                  <span className="check">{done ? '✓' : ''}</span>
                  {SECTION_META[key].label}
                </button>
              );
            })}
          </nav>
          <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%', marginBottom: 6 }} onClick={() => setView('templates')}>
              <LayoutTemplate size={14} /> Templates
            </button>
            <button className="btn btn-ghost btn-sm" style={{ width: '100%' }} onClick={() => setView('dashboard')}>All resumes</button>
          </div>
        </aside>

        <div className="editor-main">
          <div className="editor-toolbar">
            <span style={{ fontWeight: 600, fontSize: 13.5, marginRight: 8, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {activeResume.name}
            </span>
            <button className="btn btn-icon btn-ghost" data-tooltip="Undo (Ctrl+Z)" aria-label="Undo" disabled={!canUndo} onClick={undo}><Undo2 size={16} /></button>
            <button className="btn btn-icon btn-ghost" data-tooltip="Redo (Ctrl+Shift+Z)" aria-label="Redo" disabled={!canRedo} onClick={redo}><Redo2 size={16} /></button>
            <div style={{ width: 1, height: 20, background: 'var(--border)', margin: '0 4px' }} />
            <button className="btn btn-secondary btn-sm" onClick={addSample}><Sparkles size={14} /> Add Sample</button>
            <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setDialog({ type: 'clear' })}>Clear</button>
            <div style={{ flex: 1 }} />
            <button className="btn btn-secondary btn-sm" onClick={() => setCustomizeOpen((v) => !v)}><Settings2 size={14} /> Customize</button>
            <button className="btn btn-primary btn-sm" onClick={handlePrint}><Download size={14} /> Export PDF</button>
          </div>

          <div className="editor-body">
            {showWelcome && (
              <div className="help-banner">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3>Let&apos;s build your resume</h3>
                    <p style={{ margin: '4px 0 8px', color: 'var(--secondary)' }}>We&apos;ll guide you through each section.</p>
                    <ol style={{ margin: '0 0 10px 18px', color: 'var(--secondary)', fontSize: 12.5 }}>
                      <li>Personal information</li>
                      <li>Professional summary</li>
                      <li>Work experience</li>
                      <li>Education</li>
                      <li>Skills &amp; Projects</li>
                    </ol>
                    <button className="btn btn-primary btn-sm" onClick={() => { setShowWelcome(false); setSection('personal'); }}>
                      Start with Personal Information <ChevronRight size={14} />
                    </button>
                  </div>
                  <button className="btn btn-icon btn-ghost" aria-label="Dismiss" onClick={() => setShowWelcome(false)}><X size={16} /></button>
                </div>
              </div>
            )}

            {customizeOpen && (
              <div className="card" style={{ padding: 16, marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <strong style={{ fontSize: 14 }}>Customize</strong>
                  <button className="btn btn-icon btn-ghost" onClick={() => setCustomizeOpen(false)} aria-label="Close"><X size={15} /></button>
                </div>
                <div className="field">
                  <label>Accent color</label>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <input type="color" value={activeResume.accent || '#176B5B'}
                      onChange={(e) => updateResumeMeta({ accent: e.target.value })}
                      style={{ width: 40, height: 32, border: 'none', cursor: 'pointer' }} />
                    <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>{activeResume.accent || '#176B5B'}</span>
                  </div>
                </div>
                <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Template: <strong>{tpl.name}</strong>. Some templates use a fixed visual system to preserve their design.
                </p>
                <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }} onClick={() => setView('templates')}>Change template</button>
              </div>
            )}

            <SectionEditor section={section} data={resumeData} updateData={updateData} sectionDone={sectionDone} onNext={(next) => setSection(next)} />

            <div className="card" style={{ padding: 14, marginTop: 20 }}>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 8 }}>Estimated ATS Score</div>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 8 }}>Illustrative only — not a real ATS parser.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 12.5 }}>
                <div>
                  <div style={{ fontWeight: 500, color: 'var(--success)', marginBottom: 4 }}>Good</div>
                  {atsHints.good.map((g, i) => <div key={i}>✓ {g}</div>)}
                  {atsHints.good.length === 0 && <div style={{ color: 'var(--muted)' }}>—</div>}
                </div>
                <div>
                  <div style={{ fontWeight: 500, color: 'var(--warning)', marginBottom: 4 }}>Improve</div>
                  {atsHints.improve.map((g, i) => <div key={i}>• {g}</div>)}
                  {atsHints.improve.length === 0 && <div style={{ color: 'var(--muted)' }}>Looking good!</div>}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`editor-preview-pane ${mobileTab === 'preview' ? 'mobile-show' : ''}`}>
          <div className="preview-toolbar">
            <button className="btn btn-icon btn-ghost" data-tooltip="Zoom out" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(0.35, z - 0.08))}><ZoomOut size={15} /></button>
            <button className="btn btn-ghost btn-sm" onClick={() => setZoom(0.65)} style={{ fontSize: 12, minWidth: 48 }}>{Math.round(zoom * 100)}%</button>
            <button className="btn btn-icon btn-ghost" data-tooltip="Zoom in" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(1.1, z + 0.08))}><ZoomIn size={15} /></button>
            <button className="btn btn-icon btn-ghost" data-tooltip="Fit" aria-label="Fit to screen" onClick={() => setZoom(0.55)}><Minimize2 size={15} /></button>
            <div style={{ flex: 1 }} />
            <button className="btn btn-icon btn-ghost" data-tooltip="Fullscreen" aria-label="Fullscreen" onClick={() => setFullscreen(true)}><Maximize2 size={15} /></button>
            <button className="btn btn-secondary btn-sm" onClick={handlePrint}><Printer size={14} /> Print</button>
          </div>
          <div className="preview-scroll">
            <div id="resumemint-print-area" className="resume-paper" style={{ transform: `scale(${zoom})` }}>
              <PreviewErrorBoundary key={activeResume.templateId}>
                <TemplateComponent data={resumeData} accent={activeResume.accent || tpl.defaultAccent} />
              </PreviewErrorBoundary>
            </div>
          </div>
        </div>
      </div>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        <button className={`mobile-nav-btn ${mobileTab === 'sections' ? 'active' : ''}`} onClick={() => setMobileTab('sections')}><Menu size={18} /> Sections</button>
        <button className={`mobile-nav-btn ${mobileTab === 'edit' ? 'active' : ''}`} onClick={() => setMobileTab('edit')}><FileText size={18} /> Edit</button>
        <button className={`mobile-nav-btn ${mobileTab === 'preview' ? 'active' : ''}`} onClick={() => setMobileTab('preview')}><Eye size={18} /> Preview</button>
        <button className={`mobile-nav-btn ${mobileTab === 'customize' ? 'active' : ''}`} onClick={() => { setCustomizeOpen(true); setMobileTab('edit'); }}><Settings2 size={18} /> More</button>
      </nav>

      {mobileTab === 'sections' && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 45, background: 'var(--panel)', padding: '16px 12px 80px', overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <strong>Sections</strong>
            <button className="btn btn-icon btn-ghost" onClick={() => setMobileTab('edit')}><X size={18} /></button>
          </div>
          {SECTIONS.map((key) => (
            <button key={key} className={`section-nav-item ${section === key ? 'active' : ''} ${sectionDone(key) ? 'done' : ''}`}
              style={{ marginBottom: 2 }}
              onClick={() => { setSection(key); setMobileTab('edit'); }}>
              <span className="check">{sectionDone(key) ? '✓' : ''}</span>
              {SECTION_META[key].label}
            </button>
          ))}
        </div>
      )}

      <Modal open={dialog?.type === 'clear'} title="Clear this resume?" onClose={() => setDialog(null)}
        actions={<>
          <button className="btn btn-secondary" onClick={() => setDialog(null)}>Cancel</button>
          <button className="btn btn-danger" onClick={clearResume}>Clear Resume</button>
        </>}>
        <p>This will remove the current resume content. Your resume itself will not be deleted.</p>
      </Modal>
    </div>
  );
}

function SectionEditor({ section, data, updateData, sectionDone, onNext }) {
  const meta = SECTION_META[section] || {};
  const nextSection = (() => {
    const idx = SECTIONS.indexOf(section);
    return idx >= 0 && idx < SECTIONS.length - 1 ? SECTIONS[idx + 1] : null;
  })();

  return (
    <div>
      <div className="section-header">
        <h2>{meta.label}</h2>
        {meta.help && <p className="section-help">{meta.help}</p>}
      </div>
      {section === 'personal' && <PersonalEditor data={data} updateData={updateData} />}
      {section === 'summary' && <SummaryEditor data={data} updateData={updateData} />}
      {section === 'experience' && <ExperienceEditor data={data} updateData={updateData} />}
      {section === 'education' && <EducationEditor data={data} updateData={updateData} />}
      {section === 'skills' && <SkillsEditor data={data} updateData={updateData} />}
      {section === 'projects' && <ProjectsEditor data={data} updateData={updateData} />}
      {section === 'certifications' && <CertificationsEditor data={data} updateData={updateData} />}
      {section === 'languages' && <LanguagesEditor data={data} updateData={updateData} />}
      {section === 'awards' && (
        <SimpleTextListForm data={data} update={updateData} sectionKey="awards" addLabel="Add award"
          emptyTitle="Add awards & honors" emptyBody="Scholarships, competitions, company awards, or publications."
          placeholder="e.g. Employee of the Year 2022" />
      )}
      {section === 'interests' && (
        <SimpleTextListForm data={data} update={updateData} sectionKey="interests" addLabel="Add interest"
          emptyTitle="Add interests" emptyBody="Hobbies or activities that show personality (keep them professional)."
          placeholder="e.g. Open source" />
      )}
      {section === 'references' && (
        <SimpleTextListForm data={data} update={updateData} sectionKey="references" addLabel="Add reference note"
          emptyTitle="Add references note" emptyBody='Most resumes simply state that references are available upon request.'
          placeholder="Available upon request" />
      )}
      {sectionDone(section) && nextSection && (
        <div className="next-step">
          <div className="next-step-text">
            <strong>✓ {meta.label} complete</strong>
            <div>Next recommended: {SECTION_META[nextSection]?.label}</div>
          </div>
          <button className="btn btn-primary btn-sm" onClick={() => onNext(nextSection)}>
            Continue to {SECTION_META[nextSection]?.label} <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

function PersonalEditor({ data, updateData }) {
  const p = data.personal || {};
  const set = (field, value) => {
    updateData((prev) => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  };
  return (
    <div>
      <div className="field"><label htmlFor="fullName">Full name</label>
        <input id="fullName" value={p.fullName || ''} placeholder="Sarah Ahmed" onChange={(e) => set('fullName', e.target.value)} /></div>
      <div className="field"><label htmlFor="jobTitle">Job title</label>
        <input id="jobTitle" value={p.jobTitle || ''} placeholder="Software Engineer" onChange={(e) => set('jobTitle', e.target.value)} /></div>
      <div className="field-row">
        <div className="field"><label htmlFor="email">Email</label>
          <input id="email" type="email" value={p.email || ''} placeholder="sarah@email.com" onChange={(e) => set('email', e.target.value)} /></div>
        <div className="field"><label htmlFor="phone">Phone</label>
          <input id="phone" value={p.phone || ''} placeholder="+1 (555) 234-5678" onChange={(e) => set('phone', e.target.value)} /></div>
      </div>
      <div className="field"><label htmlFor="location">Location</label>
        <input id="location" value={p.location || ''} placeholder="San Francisco, CA" onChange={(e) => set('location', e.target.value)} /></div>
      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--muted)', margin: '16px 0 8px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Optional links</div>
      <div className="field-row">
        <div className="field"><label htmlFor="website">Website</label>
          <input id="website" value={p.website || ''} placeholder="sarahahmed.dev" onChange={(e) => set('website', e.target.value)} /></div>
        <div className="field"><label htmlFor="linkedin">LinkedIn</label>
          <input id="linkedin" value={p.linkedin || ''} placeholder="linkedin.com/in/…" onChange={(e) => set('linkedin', e.target.value)} /></div>
      </div>
      <div className="field"><label htmlFor="github">GitHub</label>
        <input id="github" value={p.github || ''} placeholder="github.com/…" onChange={(e) => set('github', e.target.value)} /></div>
    </div>
  );
}

function SummaryEditor({ data, updateData }) {
  return (
    <div className="field">
      <label htmlFor="summary">Professional summary</label>
      <textarea id="summary" rows={5} value={data.summary || ''}
        placeholder="Product-minded software engineer with 5+ years building scalable web applications…"
        onChange={(e) => updateData((prev) => ({ ...prev, summary: e.target.value }))} />
      <div className="field-hint">Aim for 2–4 sentences. Focus on impact and what makes you valuable.</div>
    </div>
  );
}

function ExperienceEditor({ data, updateData }) {
  const items = data.experience || [];
  const setItems = (next) => updateData((prev) => ({ ...prev, experience: next }));
  const add = () => setItems([...items, { id: uid(), position: '', company: '', location: '', start: '', end: '', current: false, achievements: [''] }]);
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Your career story starts here.</h3>
        <p>Add your first role and highlight the impact you made.</p>
        <button className="btn btn-primary" onClick={add}><Plus size={15} /> Add Experience</button>
      </div>
    );
  }
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id} className="item-card">
          <div className="item-card-header">
            <span className="item-card-title">{item.position || `Experience ${idx + 1}`}</span>
            <div className="item-actions">
              <button className="btn btn-icon btn-ghost" aria-label="Duplicate" onClick={() => {
                const copy = { ...deepClone(item), id: uid() };
                setItems([...items.slice(0, idx + 1), copy, ...items.slice(idx + 1)]);
              }}><Copy size={14} /></button>
              <button className="btn btn-icon btn-ghost" aria-label="Delete" onClick={() => setItems(items.filter((x) => x.id !== item.id))}><Trash2 size={14} /></button>
            </div>
          </div>
          <div className="field-row">
            <div className="field"><label>Position</label>
              <input value={item.position} placeholder="Senior Software Engineer" onChange={(e) => { const n = [...items]; n[idx] = { ...item, position: e.target.value }; setItems(n); }} /></div>
            <div className="field"><label>Company</label>
              <input value={item.company} placeholder="Nexus Labs" onChange={(e) => { const n = [...items]; n[idx] = { ...item, company: e.target.value }; setItems(n); }} /></div>
          </div>
          <div className="field"><label>Location</label>
            <input value={item.location || ''} placeholder="San Francisco, CA" onChange={(e) => { const n = [...items]; n[idx] = { ...item, location: e.target.value }; setItems(n); }} /></div>
          <div className="field-row">
            <div className="field"><label>Start date</label>
              <input value={item.start} placeholder="2021-03" onChange={(e) => { const n = [...items]; n[idx] = { ...item, start: e.target.value }; setItems(n); }} /></div>
            <div className="field"><label>End date</label>
              <input value={item.end || ''} placeholder="2023-06" disabled={item.current} onChange={(e) => { const n = [...items]; n[idx] = { ...item, end: e.target.value }; setItems(n); }} /></div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginBottom: 10, cursor: 'pointer' }}>
            <input type="checkbox" checked={!!item.current} onChange={(e) => { const n = [...items]; n[idx] = { ...item, current: e.target.checked, end: e.target.checked ? '' : item.end }; setItems(n); }} />
            I currently work here
          </label>
          <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--secondary)', marginBottom: 6 }}>Achievements</div>
          {(item.achievements || []).map((a, ai) => (
            <div key={ai} style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
              <input style={{ flex: 1, padding: '6px 10px', border: '1px solid var(--border)', borderRadius: 7 }}
                value={a} placeholder="Reduced page load time by 35%…"
                onChange={(e) => { const ach = [...(item.achievements || [])]; ach[ai] = e.target.value; const n = [...items]; n[idx] = { ...item, achievements: ach }; setItems(n); }} />
              <button className="btn btn-icon btn-ghost" aria-label="Remove achievement"
                onClick={() => { const ach = (item.achievements || []).filter((_, i) => i !== ai); const n = [...items]; n[idx] = { ...item, achievements: ach }; setItems(n); }}><X size={14} /></button>
            </div>
          ))}
          <button className="btn btn-ghost btn-sm" onClick={() => { const n = [...items]; n[idx] = { ...item, achievements: [...(item.achievements || []), ''] }; setItems(n); }}>+ Add achievement</button>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm" onClick={add}><Plus size={14} /> Add Experience</button>
    </div>
  );
}

function EducationEditor({ data, updateData }) {
  const items = data.education || [];
  const setItems = (next) => updateData((prev) => ({ ...prev, education: next }));
  const add = () => setItems([...items, { id: uid(), degree: '', institution: '', location: '', start: '', end: '', details: '' }]);
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Add your education</h3>
        <p>Include degrees, certifications in progress, or relevant coursework.</p>
        <button className="btn btn-primary" onClick={add}><Plus size={15} /> Add Education</button>
      </div>
    );
  }
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id} className="item-card">
          <div className="item-card-header">
            <span className="item-card-title">{item.degree || `Education ${idx + 1}`}</span>
            <button className="btn btn-icon btn-ghost" aria-label="Delete" onClick={() => setItems(items.filter((x) => x.id !== item.id))}><Trash2 size={14} /></button>
          </div>
          <div className="field"><label>Degree</label>
            <input value={item.degree} placeholder="B.S. Computer Science" onChange={(e) => { const n = [...items]; n[idx] = { ...item, degree: e.target.value }; setItems(n); }} /></div>
          <div className="field"><label>Institution</label>
            <input value={item.institution} placeholder="University of California, Berkeley" onChange={(e) => { const n = [...items]; n[idx] = { ...item, institution: e.target.value }; setItems(n); }} /></div>
          <div className="field-row">
            <div className="field"><label>Start</label>
              <input value={item.start || ''} placeholder="2014-09" onChange={(e) => { const n = [...items]; n[idx] = { ...item, start: e.target.value }; setItems(n); }} /></div>
            <div className="field"><label>End</label>
              <input value={item.end || ''} placeholder="2018-05" onChange={(e) => { const n = [...items]; n[idx] = { ...item, end: e.target.value }; setItems(n); }} /></div>
          </div>
          <div className="field"><label>Details (optional)</label>
            <input value={item.details || ''} placeholder="GPA 3.8 · Dean's List" onChange={(e) => { const n = [...items]; n[idx] = { ...item, details: e.target.value }; setItems(n); }} /></div>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm" onClick={add}><Plus size={14} /> Add Education</button>
    </div>
  );
}

function SkillsEditor({ data, updateData }) {
  const items = data.skills || [];
  const setItems = (next) => updateData((prev) => ({ ...prev, skills: next }));
  const add = () => setItems([...items, { id: uid(), name: '', category: '', level: 'Intermediate' }]);
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Showcase your skills</h3>
        <p>List technical and soft skills that match your target roles.</p>
        <button className="btn btn-primary" onClick={add}><Plus size={15} /> Add Skill</button>
      </div>
    );
  }
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id} className="item-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px auto', gap: 8, alignItems: 'end' }}>
          <div className="field" style={{ marginBottom: 0 }}><label>Skill</label>
            <input value={item.name} placeholder="React" onChange={(e) => { const n = [...items]; n[idx] = { ...item, name: e.target.value }; setItems(n); }} /></div>
          <div className="field" style={{ marginBottom: 0 }}><label>Category</label>
            <input value={item.category || ''} placeholder="Frontend" onChange={(e) => { const n = [...items]; n[idx] = { ...item, category: e.target.value }; setItems(n); }} /></div>
          <div className="field" style={{ marginBottom: 0 }}><label>Level</label>
            <select value={item.level || 'Intermediate'} onChange={(e) => { const n = [...items]; n[idx] = { ...item, level: e.target.value }; setItems(n); }}>
              {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <button className="btn btn-icon btn-ghost" aria-label="Delete" style={{ marginBottom: 2 }} onClick={() => setItems(items.filter((x) => x.id !== item.id))}><Trash2 size={14} /></button>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }} onClick={add}><Plus size={14} /> Add Skill</button>
    </div>
  );
}

function ProjectsEditor({ data, updateData }) {
  const items = data.projects || [];
  const setItems = (next) => updateData((prev) => ({ ...prev, projects: next }));
  const add = () => setItems([...items, { id: uid(), name: '', tech: '', description: '', url: '', github: '' }]);
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Show what you&apos;ve built</h3>
        <p>Projects are especially valuable for students and early-career candidates.</p>
        <button className="btn btn-primary" onClick={add}><Plus size={15} /> Add Project</button>
      </div>
    );
  }
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id} className="item-card">
          <div className="item-card-header">
            <span className="item-card-title">{item.name || `Project ${idx + 1}`}</span>
            <button className="btn btn-icon btn-ghost" aria-label="Delete" onClick={() => setItems(items.filter((x) => x.id !== item.id))}><Trash2 size={14} /></button>
          </div>
          <div className="field"><label>Project name</label>
            <input value={item.name} placeholder="TaskFlow" onChange={(e) => { const n = [...items]; n[idx] = { ...item, name: e.target.value }; setItems(n); }} /></div>
          <div className="field"><label>Technologies</label>
            <input value={item.tech || ''} placeholder="React, Node.js, PostgreSQL" onChange={(e) => { const n = [...items]; n[idx] = { ...item, tech: e.target.value }; setItems(n); }} /></div>
          <div className="field"><label>Description</label>
            <textarea rows={2} value={item.description || ''} placeholder="Open-source project management tool…"
              onChange={(e) => { const n = [...items]; n[idx] = { ...item, description: e.target.value }; setItems(n); }} /></div>
          <div className="field-row">
            <div className="field"><label>Project URL</label>
              <input value={item.url || ''} placeholder="https://…" onChange={(e) => { const n = [...items]; n[idx] = { ...item, url: e.target.value }; setItems(n); }} /></div>
            <div className="field"><label>GitHub URL</label>
              <input value={item.github || ''} placeholder="https://github.com/…" onChange={(e) => { const n = [...items]; n[idx] = { ...item, github: e.target.value }; setItems(n); }} /></div>
          </div>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm" onClick={add}><Plus size={14} /> Add Project</button>
    </div>
  );
}

function CertificationsEditor({ data, updateData }) {
  const items = data.certifications || [];
  const setItems = (next) => updateData((prev) => ({ ...prev, certifications: next }));
  const add = () => setItems([...items, { id: uid(), name: '', issuer: '', date: '' }]);
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Add certifications</h3>
        <p>Include relevant professional credentials and their issuing organizations.</p>
        <button className="btn btn-primary" onClick={add}><Plus size={15} /> Add Certification</button>
      </div>
    );
  }
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id} className="item-card">
          <div className="item-card-header">
            <span className="item-card-title">{item.name || `Certification ${idx + 1}`}</span>
            <button className="btn btn-icon btn-ghost" aria-label="Delete" onClick={() => setItems(items.filter((x) => x.id !== item.id))}><Trash2 size={14} /></button>
          </div>
          <div className="field"><label>Name</label>
            <input value={item.name} placeholder="AWS Solutions Architect – Associate" onChange={(e) => { const n = [...items]; n[idx] = { ...item, name: e.target.value }; setItems(n); }} /></div>
          <div className="field-row">
            <div className="field"><label>Issuer</label>
              <input value={item.issuer || ''} placeholder="Amazon Web Services" onChange={(e) => { const n = [...items]; n[idx] = { ...item, issuer: e.target.value }; setItems(n); }} /></div>
            <div className="field"><label>Date</label>
              <input value={item.date || ''} placeholder="2023-06" onChange={(e) => { const n = [...items]; n[idx] = { ...item, date: e.target.value }; setItems(n); }} /></div>
          </div>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm" onClick={add}><Plus size={14} /> Add Certification</button>
    </div>
  );
}

function LanguagesEditor({ data, updateData }) {
  const items = data.languages || [];
  const setItems = (next) => updateData((prev) => ({ ...prev, languages: next }));
  const add = () => setItems([...items, { id: uid(), name: '', level: 'Fluent' }]);
  const langLevels = ['Native', 'Fluent', 'Intermediate', 'Basic'];
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h3>Add languages</h3>
        <p>List languages and proficiency (Native, Fluent, Intermediate, Basic).</p>
        <button className="btn btn-primary" onClick={add}><Plus size={15} /> Add Language</button>
      </div>
    );
  }
  return (
    <div>
      {items.map((item, idx) => (
        <div key={item.id} className="item-card" style={{ display: 'grid', gridTemplateColumns: '1fr 140px auto', gap: 8, alignItems: 'end' }}>
          <div className="field" style={{ marginBottom: 0 }}><label>Language</label>
            <input value={item.name} placeholder="English" onChange={(e) => { const n = [...items]; n[idx] = { ...item, name: e.target.value }; setItems(n); }} /></div>
          <div className="field" style={{ marginBottom: 0 }}><label>Level</label>
            <select value={item.level || 'Fluent'} onChange={(e) => { const n = [...items]; n[idx] = { ...item, level: e.target.value }; setItems(n); }}>
              {langLevels.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <button className="btn btn-icon btn-ghost" aria-label="Delete" onClick={() => setItems(items.filter((x) => x.id !== item.id))}><Trash2 size={14} /></button>
        </div>
      ))}
      <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }} onClick={add}><Plus size={14} /> Add Language</button>
    </div>
  );
}
