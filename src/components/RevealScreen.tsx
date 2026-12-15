import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { DrawPair } from '../types/secretSanta';
import { Badge } from './ui/Badge';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Modal } from './ui/Modal';

interface RevealScreenProps {
  pairs: DrawPair[];
  revealedIds: string[];
  onMarkRevealed: (giverId: string) => void;
  onReroll: () => void;
  onBackToSetup: () => void;
}

export function RevealScreen({
  pairs,
  revealedIds,
  onMarkRevealed,
  onReroll,
  onBackToSetup,
}: RevealScreenProps) {
  const [activePair, setActivePair] = useState<DrawPair | null>(null);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [showOrganizerSummary, setShowOrganizerSummary] = useState(false);

  const revealedCount = revealedIds.length;
  const allRevealed = pairs.length > 0 && revealedCount === pairs.length;

  const handleCloseReveal = () => {
    if (activePair) {
      onMarkRevealed(activePair.giverId);
      setActivePair(null);
    }
  };

  return (
    <Card animate className="p-6 sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="wood-banner mt-2 inline-block px-5 py-1.5">
            <h2 className="pixel-text-shadow font-display text-xl uppercase tracking-wider text-[#fef08a]">
              Révélation
            </h2>
          </div>
          <p className="pixel-text-shadow mt-2 text-sm text-[#fefce8]">
            {revealedCount} sur {pairs.length} participants ont découvert leur
            cible.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={onBackToSetup}>
            Modifier la liste
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setActivePair(null);
              setShowOrganizerSummary(false);
              onReroll();
            }}
          >
            Relancer le tirage
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activePair ? (
          <motion.div
            key={`reveal-${activePair.giverId}`}
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.3 }}
            style={{ transformPerspective: 1000 }}
            className="mb-6"
          >
            <Card
              variant="highlight"
              padding="lg"
              className="mx-auto max-w-md text-center"
            >
              <p className="pixel-text-shadow mb-2 text-xs font-bold uppercase tracking-widest text-[#fef08a]">
                Tour de {activePair.giverName}
              </p>
              <p className="pixel-text-shadow mb-2 text-base text-[#fefce8]">
                Tu offres un cadeau à :
              </p>
              <motion.p
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.14, duration: 0.2 }}
                className="wood-tray pixel-text-shadow my-5 py-6 font-display text-3xl uppercase tracking-wider text-[#fef08a]"
              >
                {activePair.receiverName}
              </motion.p>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleCloseReveal}
              >
                Masquer et passer au suivant
              </Button>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="participant-selector"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mb-5"
          >
            <Card variant="subtle" padding="sm">
              <p className="pixel-text-shadow mb-3 text-sm font-bold text-[#fefce8]">
                {allRevealed
                  ? 'Tous les participants ont consulté leur tirage.'
                  : 'Passez l’appareil et appuyez uniquement sur votre prénom :'}
              </p>

              <div className="space-y-2">
                {pairs.map((pair) => {
                  const isRevealed = revealedIds.includes(pair.giverId);
                  return (
                    <motion.button
                      key={pair.giverId}
                      type="button"
                      whileTap={{ y: 2 }}
                      onClick={() => setActivePair(pair)}
                      className={`wood-plank flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left transition-opacity ${
                        isRevealed ? 'opacity-70' : 'opacity-100'
                      }`}
                    >
                      <span className="pixel-text-shadow text-base font-bold text-white">
                        {pair.giverName}
                      </span>
                      <Badge variant={isRevealed ? 'solid' : 'neutral'}>
                        {isRevealed ? 'Vu' : 'Ouvrir'}
                      </Badge>
                    </motion.button>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-1">
        {!showOrganizerSummary ? (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsConfirmModalOpen(true)}
          >
            Voir le récapitulatif complet
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card variant="subtle" padding="md">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="pixel-text-shadow text-xs font-bold uppercase tracking-widest text-[#fef08a]">
                  Récapitulatif organisateur
                </h3>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowOrganizerSummary(false)}
                >
                  Masquer
                </Button>
              </div>
              <ul className="space-y-2 text-sm">
                {pairs.map((pair) => (
                  <li
                    key={pair.giverId}
                    className="wood-plank grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2"
                  >
                    <span className="pixel-text-shadow font-bold text-white">
                      {pair.giverName}
                    </span>
                    <span className="pixel-text-shadow text-xs font-bold uppercase tracking-wide text-[#fef08a]">
                      offre à
                    </span>
                    <span className="pixel-text-shadow text-right font-bold text-white">
                      {pair.receiverName}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        )}
      </div>

      <Modal
        open={isConfirmModalOpen}
        title="Attention aux spoilers"
        titleId="organizer-modal-title"
        onClose={() => setIsConfirmModalOpen(false)}
        footer={
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsConfirmModalOpen(false)}
            >
              Annuler
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => {
                setIsConfirmModalOpen(false);
                setShowOrganizerSummary(true);
              }}
            >
              Afficher tout
            </Button>
          </>
        }
      >
        Êtes-vous sûr ? Toutes les combinaisons du tirage vont être affichées en
        clair à l&apos;écran. Assurez-vous que personne d&apos;autre ne regarde.
      </Modal>
    </Card>
  );
}
