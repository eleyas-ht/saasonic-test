import { homeOneLogos } from './homeOne';

export const requestDemoPageData = {
  requestDemo: {
    subtitle: 'Product demo',
    heading: 'Request a free 1-on-1 demo',
    paragraph:
      'Experience firsthand how our platform can transform your workflow and significantly enhance productivity. Complete the form to get started.',
    benefits: ['30 day free trial', '15 min free demo', 'No credit card required'],
    fields: [
      { label: 'Name of the company', name: 'company', placeholder: 'Enter your company name' },
      { label: 'Address', name: 'address', placeholder: 'Enter your address' },
      { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your email' },
      { label: 'Phone', name: 'phone', type: 'tel', placeholder: 'Enter your phone number' },
      { label: 'Message', name: 'message', type: 'textarea', placeholder: 'Let us know how we can assist you' }
    ],
    submitLabel: 'Submit'
  },

  logoStrip: {
    logos: homeOneLogos
  }
};
