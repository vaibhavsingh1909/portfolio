const STORAGE_KEY = 'case-unlocked';

// SHA-256 of the case-study password — the password itself never ships in the
// bundle. To change it: printf %s "new-password" | shasum -a 256
const PASSWORD_HASH = 'a712d4865a6b485465463b5efd2ead01250837e2df2f5b94ab359a0b8dccf590';

export function isCaseUnlocked() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function tryUnlock(password) {
  if (!window.crypto?.subtle) return false;
  const ok = (await sha256Hex(password.trim())) === PASSWORD_HASH;
  if (ok) {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* still unlocked for this render */
    }
  }
  return ok;
}

