import type { SecretSantaSession } from '../types/secretSanta';

const STORAGE_KEY = 'secret-santa-session-v1';

export function loadSession(): SecretSantaSession | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<SecretSantaSession>;
    if (
      !parsed ||
      !Array.isArray(parsed.participants) ||
      !Array.isArray(parsed.pairs) ||
      !Array.isArray(parsed.revealedIds)
    ) {
      return null;
    }

    return {
      participants: parsed.participants,
      pairs: parsed.pairs,
      revealedIds: parsed.revealedIds,
    };
  } catch {
    return null;
  }
}

export function saveSession(session: SecretSantaSession): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    return;
  }
}
