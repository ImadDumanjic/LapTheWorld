const ERROR_PATTERNS = [
  ['Invalid email or password',           'errors.invalidCredentials'],
  ['Email already in use',                'errors.emailAlreadyExists'],
  ['Username already taken',              'errors.usernameTaken'],
  ['No user found with that email',       'errors.userNotFound'],
  ['Invalid or expired reset token',      'errors.invalidResetToken'],
  ['Blog post not found',                 'errors.blogNotFound'],
  ['Unauthorized',                        'errors.unauthorized'],
  ['Invalid blog status',                 'errors.blogInvalidStatus'],
  ['Export failed',                       'errors.exportFailed'],
  ['Download initiation failed',          'errors.downloadFailed'],
  ['Title and content cannot be empty',   'errors.blogContentRequired'],
  ['Invalid TOTP code',                   'errors.adminInvalidTotp'],
]

export function translateError(t, message) {
  if (!message) return t('errors.generic')

  const missingMatch = message.match(/^Missing required fields?:\s*(.+)$/i)
  if (missingMatch) return t('errors.missingFields', { fields: missingMatch[1] })

  const lockedMatch = message.match(/Account is locked.*?(\d+)\s*minutes?/i)
  if (lockedMatch) return t('errors.accountLocked', { minutes: lockedMatch[1] })

  for (const [pattern, key] of ERROR_PATTERNS) {
    if (message.includes(pattern)) return t(key)
  }

  return message
}
