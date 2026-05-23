export const forgotPasswordPageData = {
  authForm: {
    variant: 'card' as const,
    intro: { title: '' },
    fields: [
      { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your e-mail' },
      { label: 'New password', name: 'password', type: 'password', placeholder: 'Enter your password' },
      { label: 'Confirm password', name: 'confirm_password', type: 'password', placeholder: 'Confirm your password' }
    ],
    submitLabel: 'Recover Password'
  }
};
