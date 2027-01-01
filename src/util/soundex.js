const soundex = (s) => {
  return s.split(' ').map(processWordEn).join('');
};
const processWordEn = (word) => {
  if (word.length <= 2) {
    return word;
  }
  const a = word
    .toLowerCase()
    .substring(1)
    .replaceAll(['a', 'e', 'i', 'o', 'u'], '')
    .split('');
  const f = word.substring(0, 1);
  let r = '';

  const codes = {
    a: '',
    e: '',
    i: '',
    o: '',
    u: '',
    b: 1,
    f: 1,
    p: 1,
    v: 1,
    c: 2,
    g: 2,
    j: 2,
    k: 2,
    q: 2,
    s: 2,
    x: 2,
    z: 2,
    d: 3,
    t: 3,
    l: 4,
    m: 5,
    n: 5,
    r: 6,
  };

  r =
    f +
    a
      .map((v) => codes[v])
      .filter((v, i, a) => (i === 0 ? v !== codes[f] : v !== a[i - 1]))
      .join('');

  return r.toUpperCase();
};

// here is soundex for Arabic also you can enhance it by adding more mapping
const arabicMap = {
  أ: 'ا',
  إ: 'ا',
  آ: 'ا',
  ة: 'ه',
  ض: 'ظ',
  ظ: 'ظ',
  ص: 'س',
  ث: 'س',
  س: 'س',
  ق: 'ك',
  ك: 'ك',
  ط: 'ت',
  ت: 'ت',
  ذ: 'ز',
  ز: 'ز',
  غ: 'ع',
  ع: 'ع',
  ف: 'ف',
  ڤ: 'ف',
  ب: 'ب',
  پ: 'ب',
  ج: 'ج',
  چ: 'ج',
  ح: 'ح',
  خ: 'ح',
  ي: 'ي',
  ى: 'ي',
  ئ: 'ي',
  و: 'و',
  ؤ: 'و',
  ه: 'ة',
  د: 'د',
  ر: 'ر',
  ل: 'ل',
  م: 'م',
  ن: 'ن',
  ش: 'ش',

  // duplicated
  // ض: 'ز',
  // ذ: 'ذ',
  // ظ: 'ط',
  // ط: 'ظ',
  // ئ: 'ي',
  // ي: ' ئ',

  // Add more normalizations as needed
};

const phoneticGroups = {
  ا: 1,
  ه: 2,
  ة: 2,
  ح: 2,
  خ: 2,
  ع: 3,
  غ: 3,
  س: 4,
  ص: 4,
  ث: 4,
  ت: 5,
  ط: 5,
  ظ: 5,
  د: 6,
  ذ: 6,
  ر: 7,
  ز: 7,
  ل: 8,
  م: 9,
  ن: 10,
  ش: 11,
  // duplicated
  // س: 11,
  // ط: 12,
  // ظ: 12,
  // ه: 13,
  // ة: 13,
};
const soundexArabic = (text) => {
  return text.split(' ').map(processWord).join('');
};
const processWord = (word) => {
  let normalizedWord = word
    .split('')
    .map((char) => arabicMap[char] || char)
    .join('');
  let code = '';
  let previousCode = '';

  for (const char of normalizedWord) {
    const charCode = phoneticGroups[char] || '';
    if (charCode && charCode !== previousCode) {
      code += charCode;
    }
    previousCode = charCode;
  }

  return code.padEnd(4, '0').slice(0, 4);
};

export {soundex, soundexArabic};
