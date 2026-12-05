import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { create } from 'zustand';

import { todayKey, type DayKey } from '@/lib/dates';

interface Toast {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface UiState {
  toast: Toast | null;
  showToast: (message: string, action?: { label: string; onPress: () => void }) => void;
  hideToast: () => void;
}

export const useUi = create<UiState>()((set) => ({
  toast: null,
  showToast: (message, action) =>
    set({ toast: { id: Date.now(), message, actionLabel: action?.label, onAction: action?.onPress } }),
  hideToast: () => set({ toast: null }),
}));

/** Clé du jour courant, mise à jour au retour au premier plan et à minuit. */
export function useToday(): DayKey {
  const [today, setToday] = useState(todayKey());
  useEffect(() => {
    const refresh = () => setToday(todayKey());
    const sub = AppState.addEventListener('change', (s) => s === 'active' && refresh());
    const timer = setInterval(refresh, 60_000);
    return () => {
      sub.remove();
      clearInterval(timer);
    };
  }, []);
  return today;
}
