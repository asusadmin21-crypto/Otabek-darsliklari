import { useEffect, useMemo, useRef, useState } from 'react'
import { saveAs } from 'file-saver'
import { renderAsync } from 'docx-preview'
import { buildDoc, defaultForm, faylNomi, kunlar, TURLAR, type FieldKey, type FormData, type TurKey } from './templates'
import { pdfBlob } from './pdf'
import { wordBlob } from './word'
import './App.css'

const STORAGE = 'ariza-generator:form'
type Tab = 'pdf' | 'word'

function loadForm(): FormData {
  try {
    const saved = localStorage.getItem(STORAGE)
    if (saved) return { ...defaultForm(), ...JSON.parse(saved) }
  } catch {
    /* buzilgan saqlangan ma'lumot e'tiborsiz qoldiriladi */
  }
  return defaultForm()
}

function useDebounced<T>(value: T, ms: number): T {
  const [d, setD] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setD(value), ms)
    return () => clearTimeout(id)
  }, [value, ms])
  return d
}

export default function App() {
  const [form, setForm] = useState<FormData>(loadForm)
  const [tab, setTab] = useState<Tab>('pdf')
  const [pdfUrl, setPdfUrl] = useState<string>()
  const [busy, setBusy] = useState(false)
  const wordRef = useRef<HTMLDivElement>(null)

  const tur = TURLAR[form.tur]
  const doc = useMemo(() => buildDoc(form), [form])
  const debouncedDoc = useDebounced(doc, 350)

  useEffect(() => localStorage.setItem(STORAGE, JSON.stringify(form)), [form])

  // PDF preview
  useEffect(() => {
    if (tab !== 'pdf') return
    let url: string | undefined
    let cancelled = false
    pdfBlob(debouncedDoc).then((b) => {
      if (cancelled) return
      url = URL.createObjectURL(b)
      setPdfUrl(url)
    })
    return () => {
      cancelled = true
      const old = url
      if (old) setTimeout(() => URL.revokeObjectURL(old), 1000)
    }
  }, [debouncedDoc, tab])

  // Word preview
  useEffect(() => {
    if (tab !== 'word' || !wordRef.current) return
    let cancelled = false
    const el = wordRef.current
    wordBlob(debouncedDoc).then((b) => {
      if (cancelled) return
      return renderAsync(b, el, undefined, { inWrapper: true, ignoreLastRenderedPageBreak: true })
    })
    return () => {
      cancelled = true
    }
  }, [debouncedDoc, tab])

  const set = (k: FieldKey) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const setTur = (t: TurKey) =>
    setForm((f) => ({
      ...f,
      tur: t,
      // Asos qo'lda o'zgartirilmagan bo'lsa, yangi turning standart asosi qo'yiladi
      asos: !f.asos.trim() || f.asos === TURLAR[f.tur].asos ? TURLAR[t].asos : f.asos,
    }))

  const download = async (kind: Tab) => {
    setBusy(true)
    try {
      const blob = kind === 'pdf' ? await pdfBlob(doc) : await wordBlob(doc)
      saveAs(blob, faylNomi(form, kind === 'pdf' ? 'pdf' : 'docx'))
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    if (confirm('Barcha maydonlar tozalansinmi?')) setForm(defaultForm())
  }

  const has = (k: FieldKey) => tur.maydonlar.includes(k)
  const days = form.tur === 'tatil' ? kunlar(form.boshSana, form.tugSana) : null

  return (
    <div className="app">
      <aside className="panel form">
        <header>
          <h1>Buyruq generatori</h1>
          <button className="link" onClick={reset}>Tozalash</button>
        </header>

        <section>
          <label className="field">
            <span>Ariza turi</span>
            <select value={form.tur} onChange={(e) => setTur(e.target.value as TurKey)}>
              {(Object.keys(TURLAR) as TurKey[]).map((k) => (
                <option key={k} value={k}>{TURLAR[k].nomi}</option>
              ))}
            </select>
          </label>
          <div className="row">
            <label className="field">
              <span>Buyruq raqami</span>
              <input value={form.raqam} onChange={set('raqam')} placeholder="masalan, 45-K" />
            </label>
            <label className="field">
              <span>Buyruq sanasi</span>
              <input type="date" value={form.sana} onChange={set('sana')} />
            </label>
          </div>
        </section>

        <section>
          <h2>Tashkilot va rahbar</h2>
          <label className="field">
            <span>Tashkilot nomi</span>
            <input value={form.tashkilot} onChange={set('tashkilot')} placeholder='"Namuna" MChJ' />
          </label>
          <label className="field">
            <span>Shahar</span>
            <input value={form.shahar} onChange={set('shahar')} />
          </label>
          <div className="row">
            <label className="field">
              <span>Rahbar lavozimi</span>
              <input value={form.rahbarLavozim} onChange={set('rahbarLavozim')} />
            </label>
            <label className="field">
              <span>Rahbar F.I.Sh.</span>
              <input value={form.rahbarFish} onChange={set('rahbarFish')} placeholder="A.A. Karimov" />
            </label>
          </div>
        </section>

        <section>
          <h2>Xodim</h2>
          <label className="field">
            <span>F.I.Sh.</span>
            <input value={form.xodimFish} onChange={set('xodimFish')} placeholder="Aliyev Vali G'aniyevich" />
          </label>
          <div className="row">
            <label className="field">
              <span>Bo'lim</span>
              <input value={form.bolim} onChange={set('bolim')} placeholder="Moliya bo'limi" />
            </label>
            <label className="field">
              <span>Lavozim</span>
              <input value={form.lavozim} onChange={set('lavozim')} placeholder="bosh hisobchisi" />
            </label>
          </div>
          {has('yangiLavozim') && (
            <div className="row">
              <label className="field">
                <span>Yangi bo'lim</span>
                <input value={form.yangiBolim} onChange={set('yangiBolim')} />
              </label>
              <label className="field">
                <span>Yangi lavozim</span>
                <input value={form.yangiLavozim} onChange={set('yangiLavozim')} />
              </label>
            </div>
          )}
          {has('sabab') && (
            <label className="field">
              <span>Bo'shatish sababi</span>
              <input value={form.sabab} onChange={set('sabab')} />
            </label>
          )}
        </section>

        <section>
          <h2>Sanalar</h2>
          <div className="row">
            <label className="field">
              <span>{tur.boshYorliq}</span>
              <input type="date" value={form.boshSana} onChange={set('boshSana')} />
            </label>
            {tur.tugYorliq && (
              <label className="field">
                <span>{tur.tugYorliq}</span>
                <input type="date" value={form.tugSana} min={form.boshSana} onChange={set('tugSana')} />
              </label>
            )}
          </div>
          {days !== null && <p className="hint">{days} kalendar kun</p>}
        </section>

        <section>
          <h2>Asos va izoh</h2>
          <label className="field">
            <span>Asos</span>
            <input value={form.asos} onChange={set('asos')} />
          </label>
          <label className="field">
            <span>Qo'shimcha band (ixtiyoriy)</span>
            <textarea rows={3} value={form.izoh} onChange={set('izoh')} placeholder="Buyruqqa alohida band sifatida qo'shiladi" />
          </label>
        </section>
      </aside>

      <main className="panel preview">
        <div className="toolbar">
          <div className="tabs" role="tablist">
            <button role="tab" aria-selected={tab === 'pdf'} className={tab === 'pdf' ? 'on' : ''} onClick={() => setTab('pdf')}>PDF</button>
            <button role="tab" aria-selected={tab === 'word'} className={tab === 'word' ? 'on' : ''} onClick={() => setTab('word')}>Word</button>
          </div>
          <div className="actions">
            <button disabled={busy} onClick={() => download('pdf')}>⬇ PDF yuklab olish</button>
            <button disabled={busy} className="primary" onClick={() => download('word')}>⬇ Word yuklab olish</button>
          </div>
        </div>
        <div className="viewer">
          {tab === 'pdf' ? (
            pdfUrl ? <iframe title="PDF" src={`${pdfUrl}#toolbar=0&navpanes=0&view=FitH`} /> : <p className="hint">Yuklanmoqda…</p>
          ) : (
            <div className="word" ref={wordRef} />
          )}
        </div>
      </main>
    </div>
  )
}
