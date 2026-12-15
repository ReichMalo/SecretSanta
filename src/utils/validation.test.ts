import { describe, expect, it } from 'vitest';
import { validateParticipantName } from './validation';
import type { Participant } from '../types/secretSanta';

describe('validateParticipantName', () => {
  const existing: Participant[] = [
    { id: '1', name: 'Lucas' },
    { id: '2', name: 'Marie' },
  ];

  it('rejects empty or whitespace-only names', () => {
    expect(validateParticipantName('', existing).valid).toBe(false);
    expect(validateParticipantName('   ', existing).valid).toBe(false);
  });

  it('rejects duplicate names case-insensitively', () => {
    expect(validateParticipantName('lucas', existing).valid).toBe(false);
    expect(validateParticipantName('  LUCAS ', existing).valid).toBe(false);
  });

  it('accepts and trims valid unique names', () => {
    const result = validateParticipantName('  Camille  ', existing);
    expect(result).toEqual({ valid: true, normalizedName: 'Camille' });
  });
});
