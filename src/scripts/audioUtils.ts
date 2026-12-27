// Wspólne narzędzia dla odtwarzaczy audio i bezpiecznego dostępu do storage

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || Number.isNaN(seconds)) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export function calculateSeekRatio(trackEl: HTMLElement, clientX: number): number {
  const rect = trackEl.getBoundingClientRect();
  if (rect.width <= 0) return 0;
  return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
}

export function seekAudioByKey(
  audio: HTMLAudioElement,
  event: KeyboardEvent,
  stepSeconds = 5
): boolean {
  if (!audio.duration) return false;

  switch (event.key) {
    case 'ArrowRight':
      event.preventDefault();
      audio.currentTime = Math.min(audio.duration, audio.currentTime + stepSeconds);
      return true;
    case 'ArrowLeft':
      event.preventDefault();
      audio.currentTime = Math.max(0, audio.currentTime - stepSeconds);
      return true;
    case 'Home':
      event.preventDefault();
      audio.currentTime = 0;
      return true;
    case 'End':
      event.preventDefault();
      audio.currentTime = audio.duration;
      return true;
    default:
      return false;
  }
}

export function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Brak dostępu do storage — zachowaj stan tylko w bieżącej sesji
  }
}

export function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Brak dostępu do storage — zachowaj stan tylko w bieżącej sesji
  }
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
