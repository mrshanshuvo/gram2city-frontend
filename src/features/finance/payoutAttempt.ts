export interface PayoutAttempt {
  riderEmail: string;
  amount: number;
  idempotencyKey: string;
  createdAt: string;
}

export const PAYOUT_ATTEMPT_STORAGE_KEY = 'gram2city_pending_payout_attempt';

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

export const loadPayoutAttempt = (
  storage: StorageLike | null | undefined,
  riderEmail?: string,
): PayoutAttempt | null => {
  if (!storage || !riderEmail) return null;
  try {
    const raw = storage.getItem(PAYOUT_ATTEMPT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PayoutAttempt>;
    if (
      typeof parsed?.riderEmail !== 'string' ||
      parsed.riderEmail !== riderEmail ||
      typeof parsed.amount !== 'number' ||
      !Number.isFinite(parsed.amount) ||
      typeof parsed.idempotencyKey !== 'string' ||
      parsed.idempotencyKey.trim().length < 8 ||
      typeof parsed.createdAt !== 'string'
    ) {
      return null;
    }
    return parsed as PayoutAttempt;
  } catch {
    return null;
  }
};

export const savePayoutAttempt = (
  storage: StorageLike | null | undefined,
  attempt: PayoutAttempt,
): void => {
  if (!storage) return;
  try {
    storage.setItem(PAYOUT_ATTEMPT_STORAGE_KEY, JSON.stringify(attempt));
  } catch {
    // Ignore storage quota/privacy mode failures
  }
};

export const clearPayoutAttempt = (storage: StorageLike | null | undefined): void => {
  if (!storage) return;
  try {
    storage.removeItem(PAYOUT_ATTEMPT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
};

export const getOrCreatePayoutAttempt = (
  storage: StorageLike | null | undefined,
  riderEmail: string,
  amount: number,
  generateKey: () => string = () => crypto.randomUUID(),
): PayoutAttempt => {
  const existing = loadPayoutAttempt(storage, riderEmail);
  if (existing && existing.amount === amount) {
    return existing;
  }

  const nextAttempt: PayoutAttempt = {
    riderEmail,
    amount,
    idempotencyKey: generateKey(),
    createdAt: new Date().toISOString(),
  };
  savePayoutAttempt(storage, nextAttempt);
  return nextAttempt;
};

export const shouldClearPayoutAttemptOnError = (err: unknown): boolean => {
  const error = err as {
    response?: { status?: number; data?: { code?: string; message?: string } };
  };
  const status = error?.response?.status;

  // Network error, timeout (408), rate limit (429), or ambiguous 5xx server failure -> retain key for safe retry
  if (typeof status !== 'number' || status === 408 || status === 429 || status >= 500) {
    return false;
  }

  // 409 conflict: only clear on explicitly recognized terminal codes/messages; preserve key on unknown 409
  if (status === 409) {
    const code = error?.response?.data?.code;
    if (code === 'PAYOUT_IN_PROGRESS' || code === 'PAYOUT_RESERVATION_SUPERSEDED') {
      return false;
    }
    if (code === 'PAYOUT_IDEMPOTENCY_MISMATCH' || code === 'PAYOUT_TERMINAL_STATE') {
      return true;
    }

    const msg = (error?.response?.data?.message || '').trim().toLowerCase();
    if (
      msg === 'idempotency key already used with a different payout amount.' ||
      msg.startsWith('payout request with this idempotency key already ended')
    ) {
      return true;
    }
    return false;
  }

  // Definitive 4xx (400 validation / insufficient balance, 401/403 eligibility, 404 missing) -> clear
  return status >= 400 && status < 500;
};
