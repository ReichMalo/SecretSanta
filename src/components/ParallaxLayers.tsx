import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import layer1Sky from '../assets/layers/layer-1-sky.jpeg';
import layer2Village from '../assets/layers/layer-2-village.png';
import layer3Plaza from '../assets/layers/layer-3-plaza.png';
import layer4Foreground from '../assets/layers/layer-4-foreground.png';

interface IosDeviceOrientationCtor {
  requestPermission: () => Promise<'granted' | 'denied'>;
}

function hasIosOrientationPermission(
  ctor: unknown,
): ctor is IosDeviceOrientationCtor {
  return (
    typeof ctor === 'function' &&
    'requestPermission' in ctor &&
    typeof (ctor as IosDeviceOrientationCtor).requestPermission === 'function'
  );
}

function clampNormalized(value: number): number {
  return Math.max(-1, Math.min(1, value));
}

function angleDelta(current: number, base: number): number {
  let diff = current - base;
  while (diff > 180) diff -= 360;
  while (diff < -180) diff += 360;
  return diff;
}

export function ParallaxLayers() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 16 });
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 16 });

  const l1X = useTransform(smoothX, [-1, 1], [12, -12]);
  const l1Y = useTransform(smoothY, [-1, 1], [12, -12]);

  const l2X = useTransform(smoothX, [-1, 1], [22, -22]);
  const l2Y = useTransform(smoothY, [-1, 1], [22, -22]);

  const l3X = useTransform(smoothX, [-1, 1], [34, -34]);
  const l3Y = useTransform(smoothY, [-1, 1], [32, -32]);

  const l4X = useTransform(smoothX, [-1, 1], [48, -48]);
  const l4Y = useTransform(smoothY, [-1, 1], [44, -44]);

  useEffect(() => {
    let baseBeta: number | null = null;
    let baseGamma: number | null = null;
    let gyroListenerAttached = false;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.beta === null || event.gamma === null) return;

      if (baseBeta === null || baseGamma === null) {
        baseBeta = event.beta;
        baseGamma = event.gamma;
      }

      const dGamma = angleDelta(event.gamma, baseGamma);
      const dBeta = angleDelta(event.beta, baseBeta);

      const orientationAngle = window.screen.orientation?.angle ?? 0;
      const isLandscape =
        orientationAngle === 90 ||
        orientationAngle === -90 ||
        orientationAngle === 270;

      const rawX = isLandscape ? dBeta : dGamma;
      const rawY = isLandscape ? -dGamma : dBeta;

      pointerX.set(clampNormalized(rawX / 18));
      pointerY.set(clampNormalized(rawY / 14));
    };

    const attachGyro = () => {
      if (gyroListenerAttached) return;
      gyroListenerAttached = true;
      window.addEventListener('deviceorientation', handleOrientation, {
        passive: true,
      });
    };

    const orientationCtor = window.DeviceOrientationEvent;

    const handleFirstTouchForIos = async () => {
      if (!hasIosOrientationPermission(orientationCtor)) return;
      try {
        const permission = await orientationCtor.requestPermission();
        if (permission === 'granted') {
          attachGyro();
        }
      } catch {
        return;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (hasIosOrientationPermission(orientationCtor)) {
      window.addEventListener('touchend', handleFirstTouchForIos, {
        once: true,
        passive: true,
      });
    } else if ('DeviceOrientationEvent' in window) {
      attachGyro();
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchend', handleFirstTouchForIos);
      if (gyroListenerAttached) {
        window.removeEventListener('deviceorientation', handleOrientation);
      }
    };
  }, [pointerX, pointerY]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#15162c]"
      >
        <motion.img
          src={layer1Sky}
          alt=""
          style={{ x: l1X, y: l1Y, scale: 1.16 }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <motion.img
          src={layer2Village}
          alt=""
          style={{ x: l2X, y: l2Y, scale: 1.22 }}
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <motion.img
          src={layer3Plaza}
          alt=""
          style={{ x: l3X, y: l3Y, scale: 1.28 }}
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      >
        <motion.img
          src={layer4Foreground}
          alt=""
          style={{ x: l4X, y: l4Y, scale: 1.36 }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>
    </>
  );
}
