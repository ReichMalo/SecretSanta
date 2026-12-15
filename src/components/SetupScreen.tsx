import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { Participant } from '../types/secretSanta';
import { validateParticipantName } from '../utils/validation';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';

interface SetupScreenProps {
  participants: Participant[];
  onAddParticipant: (name: string) => void;
  onRemoveParticipant: (id: string) => void;
  onLaunchDraw: () => void;
  onBack: () => void;
}

const MIN_PARTICIPANTS = 3;

export function SetupScreen({
  participants,
  onAddParticipant,
  onRemoveParticipant,
  onLaunchDraw,
  onBack,
}: SetupScreenProps) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const remaining = Math.max(0, MIN_PARTICIPANTS - participants.length);
  const canLaunch = participants.length >= MIN_PARTICIPANTS;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateParticipantName(inputValue, participants);

    if (!result.valid) {
      setError(result.error);
      return;
    }

    onAddParticipant(result.normalizedName);
    setInputValue('');
    setError(null);
  };

  return (
    <Card animate className="p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="wood-banner mt-2 inline-block px-5 py-1.5">
            <h2 className="pixel-text-shadow font-display text-xl uppercase tracking-wider text-[#fef08a]">
              Participants
            </h2>
          </div>
          <p className="pixel-text-shadow mt-2 text-sm text-[#fefce8]">
            Ajoutez au moins {MIN_PARTICIPANTS} personnes pour organiser le tirage.
          </p>
        </div>
        <Button variant="secondary" size="sm" onClick={onBack}>
          Retour accueil
        </Button>
      </div>

      <Card variant="highlight" padding="sm" className="mb-5">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <Input
            id="participant-name"
            type="text"
            label="Prénom du participant"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Ex : Lucas"
            autoComplete="off"
            error={error}
          />
          <Button
            type="submit"
            variant="primary"
            size="md"
            className="shrink-0"
          >
            Ajouter à la liste
          </Button>
        </form>
      </Card>

      <Card variant="subtle" padding="sm" className="mb-5">
        <div className="mb-3 flex items-center justify-between text-xs font-bold tracking-wide text-[#fefce8]">
          <span className="pixel-text-shadow">Liste des participants</span>
          <span className="pixel-text-shadow text-[#fef08a]">
            {participants.length} au total
          </span>
        </div>

        {participants.length === 0 ? (
          <div className="border-2 border-dashed border-[#6b4122] bg-[#361f0f]/80 p-6 text-center">
            <p className="pixel-text-shadow text-sm text-[#e6cb9a]">
              Aucun prénom enregistré pour le moment.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            <AnimatePresence initial={false}>
              {participants.map((participant, index) => (
                <motion.li
                  key={participant.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.18 }}
                  className="wood-plank flex items-center justify-between px-3 py-2"
                >
                  <div className="flex items-center gap-3">
                    <span className="pixel-text-shadow border-r-2 border-[#3a2010] pr-3 font-display text-xs font-bold text-[#fef08a]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="pixel-text-shadow text-base font-bold text-white">
                      {participant.name}
                    </span>
                  </div>
                  <Button
                    variant="accent"
                    size="sm"
                    onClick={() => onRemoveParticipant(participant.id)}
                    aria-label={`Supprimer ${participant.name}`}
                  >
                    Retirer
                  </Button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        <div className="mt-3 flex items-center justify-between text-xs text-[#e6cb9a]">
          <span>
            {!canLaunch
              ? `Encore ${remaining} participant${remaining > 1 ? 's' : ''} requis`
              : 'Prêt pour le tirage'}
          </span>
          <span className="font-bold text-[#fefce8]">
            Inscrits : {participants.length}
          </span>
        </div>
      </Card>

      <div className="flex justify-center">
        <Button
          variant="primary"
          size="lg"
          fullWidth
          disabled={!canLaunch}
          onClick={onLaunchDraw}
        >
          Lancer le tirage
        </Button>
      </div>
    </Card>
  );
}
