export type Screen = 'landing' | 'setup' | 'reveal';

export interface Participant {
  id: string;
  name: string;
}

export interface DrawPair {
  giverId: string;
  giverName: string;
  receiverId: string;
  receiverName: string;
}

export interface SecretSantaSession {
  participants: Participant[];
  pairs: DrawPair[];
  revealedIds: string[];
}
