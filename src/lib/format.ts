export const won = (n: number) => `${n.toLocaleString('ko-KR')}원`
export const minusWon = (n: number) => (n > 0 ? `−${won(n)}` : won(0))
export const cx = (...xs: Array<string | false | null | undefined>) => xs.filter(Boolean).join(' ')
/** 100000 → "10만 원" */
export const manwon = (n: number) => (n % 10000 === 0 ? `${n / 10000}만 원` : won(n))

/** 받침에 따라 조사를 골라요: josa('헤어밴드', '을/를') → '헤어밴드를' */
export function josa(word: string, pair: '을/를' | '이/가' | '은/는' | '으로/로'): string {
  const [withBatchim, without] = pair.split('/')
  const code = word.charCodeAt(word.length - 1) - 0xac00
  if (code < 0 || code > 11171) return word + without
  const jong = code % 28
  if (pair === '으로/로' && jong === 8) return word + without
  return word + (jong === 0 ? without : withBatchim)
}
