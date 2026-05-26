const SENSITIVE_PATTERNS = [
  /password\s*[:=]/i,
  /passwd\s*[:=]/i,
  /secret\s*[:=]/i,
  /token\s*[:=]/i,
  /api[_-]?key\s*[:=]/i,
  /authorization\s*:/i,
  /bearer\s+[a-z0-9._-]+/i,
  /private[_-]?key/i,
  /jwt/i,
  /access[_-]?key/i,
  /aws_access_key_id/i,
  /aws_secret_access_key/i,
  /db_password/i,
  /redis_password/i,
];

export function detectSensitiveData(input: string): boolean {
  return SENSITIVE_PATTERNS.some((pattern) => pattern.test(input));
}
