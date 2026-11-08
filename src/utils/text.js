// Arabic-friendly search: one shape for similar letters, no diacritics, any letter case
export const normalizeArabic = (text = '') =>
  String(text)
    .replace(/[ً-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
    .trim()

// Does «text» contain «search», ignoring those differences?
export const matchesSearch = (text, search) => normalizeArabic(text).includes(normalizeArabic(search))
