const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

const TRANSLIT_MAP = {
  ا: "a", آ: "a", أ: "a", إ: "e",
  ب: "b", پ: "p", ت: "t", ط: "t",
  ث: "s", س: "s", ص: "s",
  ج: "j", چ: "ch", ح: "h", ه: "h", ة: "h",
  خ: "kh", د: "d", ذ: "z", ز: "z", ض: "z", ظ: "z",
  ر: "r", ژ: "zh", ش: "sh", ع: "a", غ: "gh",
  ف: "f", ق: "gh", ک: "k", ك: "k", گ: "g",
  ل: "l", م: "m", ن: "n", و: "v", ی: "y", ي: "y", ى: "y", ء: "", ؤ: "o", ئ: "y",
};

export function normalizeForSlug(input) {
  let out = String(input ?? "");
  for (let i = 0; i < 10; i += 1) {
    out = out.replaceAll(PERSIAN_DIGITS[i], String(i)).replaceAll(ARABIC_DIGITS[i], String(i));
  }
  return out
    .replaceAll("ي", "ی")
    .replaceAll("ى", "ی")
    .replaceAll("ك", "ک")
    .replaceAll("ة", "ه")
    .replaceAll("ـ", "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replaceAll("\u200c", " ")
    .toLowerCase();
}

export function transliteratePersian(input) {
  let out = "";
  for (const ch of input) {
    out += Object.hasOwn(TRANSLIT_MAP, ch) ? TRANSLIT_MAP[ch] : ch;
  }
  return out;
}

/**
 * Generate a clean URL slug from Persian, Arabic, English, or mixed text.
 *
 * @param {string} input
 * @param {object} [options]
 * @param {string} [options.separator="-"]
 * @param {boolean} [options.transliterate=false] Convert Persian letters to Latin (Finglish)
 * @param {number} [options.maxLength=0] Truncate slug cleanly at separator boundary (0 = unlimited)
 * @returns {string}
 */
export function slugify(input, options = {}) {
  const { separator = "-", transliterate = false, maxLength = 0 } = options;
  let text = normalizeForSlug(input);

  if (transliterate) {
    text = transliteratePersian(text);
  }

  // Keep Persian/Arabic letters, Latin letters, digits, spaces, hyphens
  text = text.replace(/[^a-z0-9\u0600-\u06FF\s-]/g, " ");
  const escapedSep = separator.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let slug = text
    .trim()
    .replace(/[\s_-]+/g, separator)
    .replace(new RegExp(`^${escapedSep}+|${escapedSep}+$`, "g"), "");

  if (maxLength > 0 && slug.length > maxLength) {
    const sliced = slug.slice(0, maxLength);
    const lastSep = sliced.lastIndexOf(separator);
    slug = (lastSep > 0 ? sliced.slice(0, lastSep) : sliced).replace(
      new RegExp(`${escapedSep}+$`, "g"),
      ""
    );
  }

  return slug;
}
