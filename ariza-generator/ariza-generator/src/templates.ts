// Ariza (buyruq) turlari, forma maydonlari va hujjat matnini yig'ish

export type TurKey = 'ishga_qabul' | 'tatil' | 'boshatish' | 'otkazish'

export interface FormData {
  tur: TurKey
  raqam: string
  sana: string // YYYY-MM-DD
  shahar: string
  tashkilot: string
  rahbarLavozim: string
  rahbarFish: string
  xodimFish: string
  bolim: string
  lavozim: string
  boshSana: string
  tugSana: string
  yangiBolim: string
  yangiLavozim: string
  sabab: string
  asos: string
  izoh: string
}

export type FieldKey = keyof FormData

interface TurConfig {
  nomi: string
  mavzu: string
  asos: string
  /** Ushbu tur uchun qo'shimcha ko'rinadigan maydonlar */
  maydonlar: FieldKey[]
  /** Sana maydonlari yorliqlari */
  boshYorliq: string
  tugYorliq?: string
}

export const TURLAR: Record<TurKey, TurConfig> = {
  ishga_qabul: {
    nomi: 'Ishga qabul qilish',
    mavzu: "Xodimni ishga qabul qilish to'g'risida",
    asos: 'Xodimning arizasi va mehnat shartnomasi.',
    maydonlar: ['boshSana', 'tugSana'],
    boshYorliq: 'Ishga kirish sanasi',
    tugYorliq: 'Shartnoma tugash sanasi (ixtiyoriy)',
  },
  tatil: {
    nomi: "Mehnat ta'tili",
    mavzu: "Xodimga yillik mehnat ta'tili berish to'g'risida",
    asos: "Xodimning arizasi va ta'tillar jadvali.",
    maydonlar: ['boshSana', 'tugSana'],
    boshYorliq: "Ta'til boshlanishi",
    tugYorliq: "Ta'til tugashi",
  },
  boshatish: {
    nomi: "Ishdan bo'shatish",
    mavzu: "Xodimni ishdan bo'shatish to'g'risida",
    asos: 'Xodimning arizasi.',
    maydonlar: ['boshSana', 'sabab'],
    boshYorliq: "Bo'shatish sanasi",
  },
  otkazish: {
    nomi: "Boshqa lavozimga o'tkazish",
    mavzu: "Xodimni boshqa lavozimga o'tkazish to'g'risida",
    asos: "Xodimning arizasi va mehnat shartnomasiga qo'shimcha kelishuv.",
    maydonlar: ['boshSana', 'yangiBolim', 'yangiLavozim'],
    boshYorliq: "O'tkazish sanasi",
  },
}

export const today = () => new Date().toISOString().slice(0, 10)

export const defaultForm = (): FormData => ({
  tur: 'ishga_qabul',
  raqam: '',
  sana: today(),
  shahar: 'Termiz',
  tashkilot: '',
  rahbarLavozim: 'Direktor',
  rahbarFish: '',
  xodimFish: '',
  bolim: '',
  lavozim: '',
  boshSana: '',
  tugSana: '',
  yangiBolim: '',
  yangiLavozim: '',
  sabab: "o'z xohishiga ko'ra",
  asos: TURLAR.ishga_qabul.asos,
  izoh: '',
})

// ---------- formatlash ----------

const OYLAR = [
  'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
  'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr',
]

const BLANK = '__________'

/** 2026-12-03 -> "2026-yil 3-dekabr" */
export function sanaMatn(iso: string): string {
  if (!iso) return BLANK
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return BLANK
  return `${y}-yil ${d}-${OYLAR[m - 1]}`
}

/** Kalendar kunlar soni (ikkala sana ham kiradi) */
export function kunlar(bosh: string, tug: string): number | null {
  if (!bosh || !tug) return null
  const ms = Date.parse(tug) - Date.parse(bosh)
  if (Number.isNaN(ms) || ms < 0) return null
  return Math.round(ms / 86_400_000) + 1
}

const v = (s: string) => (s.trim() ? s.trim() : BLANK)

// ---------- hujjat modeli (PDF va Word uchun umumiy) ----------

export interface DocModel {
  tashkilot: string
  sana: string
  raqam: string
  shahar: string
  mavzu: string
  bandlar: string[]
  asos: string
  rahbarLavozim: string
  rahbarFish: string
  xodimFish: string
}

export function buildDoc(f: FormData): DocModel {
  const t = TURLAR[f.tur]
  const xodim = v(f.xodimFish)
  const joy = [f.bolim.trim(), f.lavozim.trim()].filter(Boolean).join(' ') || BLANK
  const bosh = sanaMatn(f.boshSana)
  const tug = sanaMatn(f.tugSana)
  const bandlar: string[] = []

  switch (f.tur) {
    case 'ishga_qabul':
      bandlar.push(
        f.tugSana
          ? `${xodim} ${bosh}dan ${tug}gacha muddatli mehnat shartnomasi asosida ${joy} lavozimiga ishga qabul qilinsin.`
          : `${xodim} ${bosh}dan boshlab ${joy} lavozimiga ishga qabul qilinsin.`,
        'Lavozim maoshi shtat jadvaliga muvofiq belgilansin.',
      )
      break
    case 'tatil': {
      const n = kunlar(f.boshSana, f.tugSana)
      bandlar.push(
        `${joy} ${xodim}ga ${bosh}dan ${tug}gacha ${n ?? '___'} kalendar kunlik yillik asosiy mehnat ta'tili berilsin.`,
        "Buxgalteriyaga ta'til haqini hisoblab berish topshirilsin.",
      )
      break
    }
    case 'boshatish':
      bandlar.push(
        `${joy} ${xodim} ${bosh}dan boshlab ${v(f.sabab)} egallab turgan lavozimidan ishdan bo'shatilsin.`,
        "Buxgalteriyaga xodim bilan to'liq hisob-kitob qilish topshirilsin.",
        "Kadrlar bo'limiga tegishli hujjatlarni rasmiylashtirish topshirilsin.",
      )
      break
    case 'otkazish': {
      const yangi = [f.yangiBolim.trim(), f.yangiLavozim.trim()].filter(Boolean).join(' ') || BLANK
      bandlar.push(
        `${joy} ${xodim} ${bosh}dan boshlab ${yangi} lavozimiga o'tkazilsin.`,
        'Lavozim maoshi shtat jadvaliga muvofiq belgilansin.',
      )
      break
    }
  }
  if (f.izoh.trim()) bandlar.push(f.izoh.trim())
  bandlar.push("Mazkur buyruq ijrosini nazorat qilish o'z zimmamda qoladi.")

  return {
    tashkilot: v(f.tashkilot),
    sana: sanaMatn(f.sana),
    raqam: v(f.raqam),
    shahar: v(f.shahar),
    mavzu: t.mavzu,
    bandlar,
    asos: v(f.asos),
    rahbarLavozim: v(f.rahbarLavozim),
    rahbarFish: v(f.rahbarFish),
    xodimFish: xodim,
  }
}

export const faylNomi = (f: FormData, ext: string) =>
  `buyruq-${(f.raqam.trim() || 'yangi').replace(/[^\p{L}\p{N}_-]+/gu, '_')}.${ext}`
