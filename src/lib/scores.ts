import { useSyncExternalStore } from 'react'

import { read, subscribe, write } from './storage'

// Todo lo que el juego recuerda, en el localStorage de este navegador.
const KEY = 'carnet-b:v1'

export type Run = { score: number; total: number; at: string; tema: number | 'all' }
export type TopicStat = { ok: number; fail: number }
export type Save = { best: number; runs: Run[]; byTopic: Record<string, TopicStat> }

const EMPTY: Save = { best: 0, runs: [], byTopic: {} }

export type Answer = { tema: number; ok: boolean }

let cache: { raw: string; value: Save } | null = null

function snapshot(): Save {
  const value = read<Partial<Save>>(KEY, EMPTY)
  const raw = JSON.stringify(value)
  if (cache && cache.raw === raw) return cache.value
  const byTopic: Record<string, TopicStat> = {}
  if (value.byTopic && typeof value.byTopic === 'object') {
    for (const [k, v] of Object.entries(value.byTopic)) {
      if (v && Number.isFinite(v.ok) && Number.isFinite(v.fail)) byTopic[k] = { ok: v.ok, fail: v.fail }
    }
  }
  const safe: Save = {
    best: Number.isFinite(value.best) ? Number(value.best) : 0,
    runs: Array.isArray(value.runs) ? value.runs.slice(0, 10) : [],
    byTopic,
  }
  cache = { raw, value: safe }
  return safe
}

export function useSave(): Save {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY)
}

/** Guarda una ruta terminada y actualiza los aciertos por tema. */
export function recordRun(run: { score: number; total: number; tema: number | 'all'; answers: Answer[] }): { isBest: boolean; best: number } {
  const save = snapshot()
  const byTopic: Record<string, TopicStat> = { ...save.byTopic }
  for (const a of run.answers) {
    const k = String(a.tema)
    const stat = byTopic[k] ?? { ok: 0, fail: 0 }
    byTopic[k] = { ok: stat.ok + (a.ok ? 1 : 0), fail: stat.fail + (a.ok ? 0 : 1) }
  }
  const isBest = run.tema === 'all' && run.score > save.best
  const best = isBest ? run.score : save.best
  const entry: Run = { score: run.score, total: run.total, at: new Date().toISOString(), tema: run.tema }
  write(KEY, { ...save, best, byTopic, runs: [entry, ...save.runs].slice(0, 10) })
  return { isBest, best }
}

export function clearScores() {
  write(KEY, EMPTY)
}

/** Aciertos y porcentaje de un tema, o null si aún no se ha practicado. */
export function topicStat(save: Save, n: number): { ok: number; total: number; pct: number } | null {
  const s = save.byTopic[String(n)]
  if (!s) return null
  const total = s.ok + s.fail
  if (total === 0) return null
  return { ok: s.ok, total, pct: Math.round((s.ok / total) * 100) }
}
