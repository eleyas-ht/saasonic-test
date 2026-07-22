export const signUpPageData = {
  hero: {
    title: 'Create new account',
    description:
      'Join our community of innovative leaders transforming enterprise management and growth. Take the first step towards business excellence. Sign up now!'
  },

  authForm: {
    variant: 'card' as const,
    intro: { title: 'Get started!' },
    fields: [
      { label: 'Name', name: 'name', placeholder: 'Enter your name', half: true },
      { label: 'Email', name: 'email', type: 'email' as const, placeholder: 'Enter your e-mail', half: true },
      { label: 'Password', name: 'password', type: 'password' as const, placeholder: 'Enter your password' },
      { label: 'Confirm password', name: 'confirm_password', type: 'password' as const, placeholder: 'Confirm your password' }
    ],
    submitLabel: 'Register',
    termsText:
      'I agree to the <a href="/legal/terms" class="font-bold underline">Terms &amp; Conditions</a> and <a href="/legal/privacy" class="font-bold underline">Privacy Policy</a>',
    helperPrefix: 'Already have an account?',
    helperLinks: [{ label: 'Login here', href: '/user-authentication/log-in' }]
  }
};
