// Accélération uniforme d'un plan : la scène est animée sur sa durée de conception puis jouée plus vite pour tenir
// dans sa place sur la grille du morceau. Toutes les animations (y compris celles des composants du kit) lisent
// l'image via useSceneFrame(), qui vaut useCurrentFrame() quand aucune vitesse n'est fournie.
import React, { createContext, useContext } from 'react';
import { useCurrentFrame } from 'remotion';

const SpeedCtx = createContext(1);

export const SceneSpeed: React.FC<{ speed: number; children: React.ReactNode }> = ({ speed, children }) => (
  <SpeedCtx.Provider value={speed}>{children}</SpeedCtx.Provider>
);

/** Image courante dans le temps de conception de la scène (fractionnaire si la scène est accélérée). */
export const useSceneFrame = () => useCurrentFrame() * useContext(SpeedCtx);
