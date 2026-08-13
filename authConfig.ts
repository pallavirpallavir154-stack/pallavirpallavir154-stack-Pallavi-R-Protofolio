export const AUTHORIZED_ADMIN_EMAILS = [
  'pallavirpallavir154@gmail.com',
  'pallavirplalavir154@gmail.com'
];

/**
 * Normalizes email strings (lowercase, trim whitespace)
 */
export const normalizeEmail = (email: string | null | undefined): string => {
  if (!email) return '';
  return email.toLowerCase().trim();
};

/**
 * Validates if the given email is an authorized admin owner
 */
export const isAuthorizedAdminEmail = (email: string | null | undefined): boolean => {
  const normalized = normalizeEmail(email);
  if (!normalized) return false;
  return AUTHORIZED_ADMIN_EMAILS.some(
    (authorizedEmail) => normalizeEmail(authorizedEmail) === normalized
  );
};
