import { motion } from 'motion/react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

interface LandingScreenProps {
  hasExistingDraw: boolean;
  participantCount: number;
  onStart: () => void;
  onResumeDraw: () => void;
}

export function LandingScreen({
  hasExistingDraw,
  participantCount,
  onStart,
  onResumeDraw,
}: LandingScreenProps) {
  return (
    <Card animate className="p-8 text-center sm:p-10">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.04, duration: 0.22 }}
        className="wood-banner mx-auto mb-5 mt-2 inline-block px-7 py-2.5"
      >
        <h1 className="pixel-text-shadow font-display text-3xl uppercase tracking-wider text-[#fef08a] sm:text-5xl">
          Secret Santa
        </h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.22 }}
        className="pixel-text-shadow mx-auto mb-7 max-w-md text-base leading-relaxed text-[#fefce8] sm:text-lg"
      >
        Organisez votre tirage au sort sur un seul appareil partagé. Chacun
        découvre sa cible à tour de rôle, sans jamais révéler les autres paires.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.22 }}
        className="flex flex-col justify-center gap-3"
      >
        <Button variant="primary" size="lg" fullWidth onClick={onStart}>
          {participantCount > 0 && !hasExistingDraw
            ? `Configurer les participants (${participantCount})`
            : 'Configurer le tirage'}
        </Button>

        {hasExistingDraw && (
          <Button variant="secondary" size="lg" fullWidth onClick={onResumeDraw}>
            Reprendre le tirage en cours
          </Button>
        )}
      </motion.div>
    </Card>
  );
}
