import type { DrawPair, Participant } from '../types/secretSanta';

export function generateSecretSantaDraw(participants: Participant[]): DrawPair[] {
  if (participants.length < 3) {
    throw new Error('Il faut au moins 3 participants pour effectuer un tirage.');
  }

  const shuffled = [...participants];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.map((giver, index) => {
    const receiver = shuffled[(index + 1) % shuffled.length];
    return {
      giverId: giver.id,
      giverName: giver.name,
      receiverId: receiver.id,
      receiverName: receiver.name,
    };
  });
}
