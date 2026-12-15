import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import type { DrawPair, Participant, Screen } from './types/secretSanta';
import { generateSecretSantaDraw } from './utils/draw';
import { loadSession, saveSession } from './utils/storage';
import { LandingScreen } from './components/LandingScreen';
import { SetupScreen } from './components/SetupScreen';
import { RevealScreen } from './components/RevealScreen';
import { ParallaxLayers } from './components/ParallaxLayers';
import { PixelSnow } from './components/PixelSnow';

function createParticipantId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function App() {
  const [initialSession] = useState(() => loadSession());

  const [screen, setScreen] = useState<Screen>('landing');
  const [participants, setParticipants] = useState<Participant[]>(
    initialSession?.participants ?? [],
  );
  const [pairs, setPairs] = useState<DrawPair[]>(
    initialSession?.pairs ?? [],
  );
  const [revealedIds, setRevealedIds] = useState<string[]>(
    initialSession?.revealedIds ?? [],
  );

  useEffect(() => {
    saveSession({ participants, pairs, revealedIds });
  }, [participants, pairs, revealedIds]);

  const handleAddParticipant = (name: string) => {
    setParticipants((prev) => [...prev, { id: createParticipantId(), name }]);
    setPairs([]);
    setRevealedIds([]);
  };

  const handleRemoveParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
    setPairs([]);
    setRevealedIds([]);
  };

  const handleLaunchDraw = () => {
    const generated = generateSecretSantaDraw(participants);
    setPairs(generated);
    setRevealedIds([]);
    setScreen('reveal');
  };

  const handleMarkRevealed = (giverId: string) => {
    setRevealedIds((prev) =>
      prev.includes(giverId) ? prev : [...prev, giverId],
    );
  };

  const containerWidthClass =
    screen === 'landing' ? 'max-w-xl' : 'max-w-3xl';

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#15162c] px-4 py-12 text-[#f8fafc]">
      <ParallaxLayers />
      <PixelSnow />

      <div className={`relative z-10 mx-auto w-full ${containerWidthClass}`}>
        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingScreen
              key="landing"
              hasExistingDraw={pairs.length > 0}
              participantCount={participants.length}
              onStart={() => setScreen('setup')}
              onResumeDraw={() => setScreen('reveal')}
            />
          )}

          {screen === 'setup' && (
            <SetupScreen
              key="setup"
              participants={participants}
              onAddParticipant={handleAddParticipant}
              onRemoveParticipant={handleRemoveParticipant}
              onLaunchDraw={handleLaunchDraw}
              onBack={() => setScreen('landing')}
            />
          )}

          {screen === 'reveal' && (
            <RevealScreen
              key="reveal"
              pairs={pairs}
              revealedIds={revealedIds}
              onMarkRevealed={handleMarkRevealed}
              onReroll={handleLaunchDraw}
              onBackToSetup={() => setScreen('setup')}
            />
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default App;
