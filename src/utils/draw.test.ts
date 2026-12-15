import { describe, expect, it } from 'vitest';
import { generateSecretSantaDraw } from './draw';
import type { Participant } from '../types/secretSanta';

function makeParticipants(names: string[]): Participant[] {
  return names.map((name, index) => ({ id: `id-${index}`, name }));
}

describe('generateSecretSantaDraw', () => {
  it('throws if fewer than 3 participants are provided', () => {
    expect(() => generateSecretSantaDraw(makeParticipants([]))).toThrow();
    expect(() => generateSecretSantaDraw(makeParticipants(['Alice']))).toThrow();
    expect(() => generateSecretSantaDraw(makeParticipants(['Alice', 'Bob']))).toThrow();
  });

  it('never assigns a participant to themselves and preserves bijection', () => {
    const participants = makeParticipants(['Alice', 'Bob', 'Charlie', 'Diane', 'Éric']);

    for (let run = 0; run < 50; run++) {
      const pairs = generateSecretSantaDraw(participants);

      expect(pairs).toHaveLength(participants.length);

      for (const pair of pairs) {
        expect(pair.giverId).not.toBe(pair.receiverId);
        expect(pair.giverName).not.toBe(pair.receiverName);
      }

      const givers = new Set(pairs.map((p) => p.giverId));
      const receivers = new Set(pairs.map((p) => p.receiverId));
      expect(givers.size).toBe(participants.length);
      expect(receivers.size).toBe(participants.length);
    }
  });
});
