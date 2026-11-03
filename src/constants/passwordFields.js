// New password + confirmation, shared by register, reset and profile
export const NEW_PASSWORD_FIELDS = [
  { name: 'password', label: 'كلمة المرور', type: 'password', autoComplete: 'new-password', minLength: 8 },
  { name: 'confirmPassword', label: 'تأكيد كلمة المرور', type: 'password', autoComplete: 'new-password' },
]

// Error under the confirmation field
export const PASSWORD_MISMATCH = 'كلمتا المرور غير متطابقتين'