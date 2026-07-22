export const logInPageData = {
  authForm: {
    variant: 'card' as const,
    intro: { title: 'Get started!' },
    fields: [
      { label: 'Email', name: 'email', type: 'email' as const, placeholder: 'Enter your e-mail' },
      { label: 'Password', name: 'password', type: 'password' as const, placeholder: 'Enter your password' }
    ],
    forgotPasswordHref: '/user-authentication/forgot-password',
    submitLabel: 'Log In',
    helperPrefix: "Don't have an account?",
    helperLinks: [{ label: 'Sign up', href: '/user-authentication/sign-up' }]
  }
};
