'use client';
import { MotionConfig } from 'motion/react';

// reducedMotion="user" : les déplacements sont retirés pour qui a demandé moins d'animations dans son système.
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
