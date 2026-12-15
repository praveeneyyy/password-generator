const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');

// Rejection sampling avoids modulo bias; do not fall back to Math.random.
function secureIndex(size) {
    const limit = Math.floor(0x100000000 / size) * size;
    const value = new Uint32Array(1);
    do { globalThis.crypto.getRandomValues(value); } while (value[0] >= limit);
    return value[0] % size;
}
function generatePassword(lower, upper, number, symbol, length) {
    const sets = [
        lower && 'abcdefghijklmnopqrstuvwxyz',
        upper && 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        number && '0123456789',
        symbol && '!@#$%^&*(){}[]=<>/,.'
    ].filter(Boolean);
    if (!Number.isInteger(length) || length < 4 || length > 20 || !sets.length || length < sets.length) return '';
    const pool = sets.join('');
    const pick = s => s[secureIndex(s.length)];
    const chars = sets.map(pick);
    while (chars.length < length) chars.push(pick(pool));
    for (let i = chars.length - 1; i > 0; i--) {
        const j = secureIndex(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return chars.join('');
}
generateEl.addEventListener('click', () => {
    try {
        const password = generatePassword(lowercaseEl.checked, uppercaseEl.checked, numbersEl.checked, symbolsEl.checked, Number(lengthEl.value));
        resultEl.textContent = password;
        if (!password) alert('Choose at least one character set and a length between 4 and 20.');
    } catch {
        resultEl.textContent = '';
        alert('Secure random generation is unavailable in this browser.');
    }
});
clipboardEl.addEventListener('click', async () => {
    const password = resultEl.textContent;
    if (!password) return;
    try {
        await navigator.clipboard.writeText(password);
        alert('Password copied to clipboard!');
    } catch {
        alert('Clipboard access is unavailable. Select and copy the password manually.');
    }
});
