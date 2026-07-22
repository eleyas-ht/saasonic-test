export const forgotPasswordPageData = {
  authForm: {
    variant: 'card' as const,
    intro: { title: '' },
    fields: [
      { label: 'Email', name: 'email', type: 'email' as const, placeholder: 'Enter your e-mail' },
      { label: 'New password', name: 'password', type: 'password' as const, placeholder: 'Enter your password' },
      { label: 'Confirm password', name: 'confirm_password', type: 'password' as const, placeholder: 'Confirm your password' }
    ],
    submitLabel: 'Recover Password'
  }
};
