// Sezonowa konfiguracja motywu zimowego.
// Główny wyłącznik build-time: ustaw na false, aby całkowicie usunąć motyw ze strony (0 KB).
export const WINTER_ENABLED = true;

// Automatyczny okres aktywności motywu po stronie klienta (włącznie): 1 grudnia – 6 stycznia.
// Poza sezonem można wymusić podgląd parametrem ?winter=1 w URL (lub wyłączyć przez ?winter=0).
export const WINTER_RANGE = {
  startMonth: 12,
  startDay: 1,
  endMonth: 1,
  endDay: 6,
} as const;

export const WINTER_STORAGE_KEY = 'winter_snow';
