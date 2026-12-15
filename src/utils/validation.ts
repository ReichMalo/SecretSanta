import type { Participant } from '../types/secretSanta';

export type NameValidationResult =
  | { valid: true; normalizedName: string }
  | { valid: false; error: string };

export function validateParticipantName(
  rawName: string,
  existingParticipants: Participant[],
): NameValidationResult {
  const normalizedName = rawName.trim();

  if (!normalizedName) {
    return { valid: false, error: 'Veuillez saisir un prénom.' };
  }

  const lower = normalizedName.toLowerCase();
  const isDuplicate = existingParticipants.some(
    (participant) => participant.name.toLowerCase() === lower,
  );

  if (isDuplicate) {
    return {
      valid: false,
      error: `« ${normalizedName} » est déjà dans la liste.`,
    };
  }

  return { valid: true, normalizedName };
}
