import { contactItems } from './site';

export const contactPageData = {
  hero: {
    eyebrow: 'Contact us',
    title: "Got queries? Let's chat",
    description:
      'A contact layout built for demos, pricing inquiries, partnerships, and implementation questions.'
  },

  contactForm: {
    items: contactItems,
    fields: [
      { label: 'Name of the company', name: 'company', placeholder: 'Enter your company name' },
      { label: 'Address', name: 'address', placeholder: 'Enter your address' },
      { label: 'Email', name: 'email', type: 'email' as const, placeholder: 'Enter your email' },
      { label: 'Phone', name: 'phone', type: 'tel' as const, placeholder: 'Enter your phone number' },
      { label: 'Message', name: 'message', type: 'textarea' as const, placeholder: 'Let us know how we can assist you' }
    ],
    submitLabel: 'Submit'
  }
};
