import { image } from '../lib/images';
import type { PageData } from '../lib/types';
import {
  blogPosts,
  compareRows,
  contactItems,
  faqs,
  features,
  integrations,
  monthlyPlans,
  privacyBlocks,
  services,
  team,
  termsBlocks,
  testimonials,
  yearlyPlans
} from './site';
import {
  homeOneFeatures,
  homeOneLogos,
  homeOneMonthlyPlans,
  homeOneSteps,
  homeOneTestimonials,
  homeOneYearlyPlans
} from './homeOne';

const baseCta = {
  type: 'cta' as const,
  title: 'Ready to experience the future of business technology?',
  description: 'Book a tailored walkthrough or start exploring the product pages right away.',
  primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
  secondaryCta: { label: 'Get started', href: '/pricing' }
};

export const pages: PageData[] = [
  {
    slug: 'home/home-one',
    title: 'Home One',
    description: 'Dark-mode SaaS homepage with product hero, service blocks, pricing, and social proof.',
    headerTheme: 'dark',
    headerTransparent: true,
    sections: [
      {
        type: 'hero',
        variant: 'home-one',
        hero: {
          eyebrow: 'Modern SaaS template',
          title: 'Make life easy with our <span class="text-primary">SaaS</span> product',
          description:
            'Our cutting-edge software as a service (SaaS) solution is designed to empower organizations of all sizes and industries to thrive in today\u2019s fast-paced digital landscape.',
          primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
          secondaryCta: { label: 'Get started', href: '/pricing' },
          image: image('hero-image-light.png'),
          imageAlt: 'Hero dashboard',
          floatingImages: [
            { image: image('hero-image-element-one.png'), alt: 'Hero stat card', className: 'left-0 top-[50px] w-[150px] md:w-[220px]' },
            { image: image('hero-image-element-two.png'), alt: 'Hero checklist card', className: 'bottom-[55px] right-0 w-[180px] md:w-[280px]' }
          ]
        }
      },
      {
        type: 'logo-strip',
        logos: homeOneLogos
      },
      {
        type: 'feature-grid',
        layout: 'home-one',
        intro: {
          title: 'Boost your business with powerful features',
          description: 'Elevate your business with powerful features designed to drive growth and efficiency.'
        },
        items: homeOneFeatures,
        viewAllHref: '/our-features'
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'These pivotal offerings form the backbone of our activities, ensuring seamless functionality and driving success.'
        },
        items: services.slice(0, 3),
        viewAllHref: '/our-services'
      },
      {
        type: 'steps',
        intro: {
          eyebrow: 'Get started',
          title: 'Get started with three simple steps',
          description: 'Ready to supercharge your business? Discover the three powerful steps to ignite your goals and propel your success to new heights.'
        },
        items: homeOneSteps,
        bullets: ['No-code change', 'No agent installation'],
        cta: { label: 'Book a demo', href: '/request-a-demo' }
      },
      {
        type: 'video-popup',
        title: 'Bring your customer service to the next level of excellence',
        image: image('video-popup-image.jpg'),
        imageAlt: 'Customer service excellence',
        videoUrl: 'https://www.youtube.com/watch?v=wrFmJckptN8'
      },
      {
        type: 'pricing',
        intro: {
          title: 'Our Pricing',
          description: 'Explore our transparent pricing model designed to suit your needs. Discover cost-effective solutions without compromising on quality.'
        },
        monthly: homeOneMonthlyPlans,
        yearly: homeOneYearlyPlans
      },
      {
        type: 'testimonials',
        intro: {
          eyebrow: 'Testimonials',
          title: 'What our clients say',
          description: 'These testimonials reveal our users\u2019 diverse aspects and experiences, showcasing the platform\u2019s efficiency and reliability.'
        },
        items: homeOneTestimonials
      },
      baseCta
    ]
  },
  {
    slug: 'home-two',
    title: 'Home Two',
    description: 'Bright SaaS homepage with floating visual accents, pricing cards, and slider-driven testimonials.',
    headerTheme: 'light',
    headerTransparent: true,
    sections: [
      {
        type: 'hero',
        variant: 'home-two',
        hero: {
          eyebrow: 'Startup-ready growth platform',
          title: 'Make life easy with our <span class="text-primary">SaaS</span> product',
          description:
            'A bright alternative homepage layout focused on clarity, visual storytelling, and lightweight product explanation.',
          primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
          secondaryCta: { label: 'Get started', href: '/pricing' },
          image: image('mobile-responsive.png'),
          imageAlt: 'Responsive dashboard preview',
          floatingImages: [
            { image: image('mobile-responsive-shape-one.svg'), alt: 'Shape one', className: '-left-4 top-8 w-16 md:w-24' },
            { image: image('mobile-responsive-shape-two.svg'), alt: 'Shape two', className: '-right-4 bottom-10 w-16 md:w-24' }
          ]
        }
      },
      {
        type: 'feature-grid',
        intro: {
          eyebrow: 'Boost your business',
          title: 'Boost your business with powerful features',
          description: 'A focused set of product benefits designed for faster onboarding and easier communication.'
        },
        items: features
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Our services',
          title: 'Our services to help your business succeed',
          description: 'Use the service archive or individual detail pages to show what sits around your core SaaS offer.'
        },
        items: services.slice(0, 3)
      },
      {
        type: 'steps',
        intro: {
          eyebrow: 'Three simple steps',
          title: 'Get started with three simple steps',
          description: 'A clear onboarding story that works especially well for trial-led SaaS businesses.'
        },
        image: image('get-started-image.jpg'),
        imageAlt: 'Onboarding illustration',
        items: [
          { title: 'Register', description: 'Create your account. No credit card required.' },
          { title: 'Connect your account', description: 'Connect all of your account with no hassle.' },
          { title: "You're set!", description: "You're all set to unleash the platform's full potential." }
        ]
      },
      {
        type: 'pricing',
        intro: {
          eyebrow: 'Simple pricing',
          title: 'Simple, transparent pricing',
          description: 'Explore cost-effective monthly and yearly options in compact card layouts.'
        },
        monthly: monthlyPlans,
        yearly: yearlyPlans,
        compact: true
      },
      {
        type: 'testimonials',
        intro: {
          eyebrow: 'What our clients say',
          title: 'What our clients say',
          description: 'Use the slider version when you want more visual emphasis and fewer cards at once.'
        },
        items: testimonials.slice(0, 3),
        slider: true
      }
    ]
  },
  {
    slug: 'about-us',
    title: 'About Us',
    description: 'Mission, values, supporting visuals, and services for a SaaS product company.',
    sections: [
      {
        type: 'about-hero',
        title: 'We are on a <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">mission</span> to innovate your business',
        description: 'Our mission is to revolutionize and elevate your business management experience, empowering you to not just survive but thrive in a constantly evolving landscape'
      },
      {
        type: 'our-vision',
        heading: 'We are a team of experienced professionals in various specialties, and we believe that achieving our goals relies on the user experience.',
        paragraph: 'By prioritizing a user-centered mindset, we ensure that our collective skills converge to create solutions that not only meet but exceed the expectations of our clients and end-users.<br><br>Through a blend of individual skills and collaborative efforts, we aim to elevate user engagement to new heights.',
        primaryCta: { label: 'Book a demo', href: '/request-a-demo' },
        secondaryCta: { label: 'Get started', href: '/pricing' }
      },
      {
        type: 'fun-facts',
        heading: 'Learn why SaaSonic is the best',
        description: "Uncover the reasons behind SaaSonic's distinction in boosting efficiency, and revolutionizing your business processes.",
        stats: [
          { value: '90', suffix: '%', label: 'Customer satisfaction' },
          { value: '4.9', label: 'Star rating' },
          { value: '2', suffix: 'M', label: 'Social follower' },
          { value: '#1', label: 'CRM software' }
        ]
      },
      {
        type: 'our-mission',
        heading: 'Our mission is to grow your business',
        paragraph: 'At the heart of our endeavors lies the relentless pursuit of facilitating robust business expansion. We remain unwaveringly committed to harnessing strategic approaches to not only drive but also sustainably nurture substantial growth.',
        cta: { label: 'Book a demo', href: '/request-a-demo' }
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'These pivotal offerings form the backbone of our activities, ensuring seamless functionality and driving the success of our endeavors.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'our-services',
    title: 'Our Services',
    description: 'Service archive page for growth, product, and support offerings.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Services',
          title: 'Our <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">services</span> to help your business succeed',
          description: 'A reusable service archive for agencies, SaaS consultancies, and platform-led product companies.'
        }
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Service archive',
          title: 'Explore our core growth services',
          description: 'Use cards for higher-level offerings and direct detail pages for deeper positioning.'
        },
        items: services
      }
    ]
  },
  {
    slug: 'our-features',
    title: 'Our Features',
    description: 'Feature archive page highlighting product capabilities and benefits.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Features',
          title: 'Powerful <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">features</span> to boost your business',
          description: 'Highlight the capabilities of your product with clear card hierarchy and supporting imagery.'
        }
      },
      {
        type: 'feature-grid',
        layout: 'home-two',
        intro: {
          eyebrow: 'Feature archive',
          title: 'Powerful features to boost your business',
          description: 'Elevate your business with powerful features designed to propel growth and efficiency.'
        },
        items: features
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Supporting services',
          title: 'Our services to help your business succeed',
          description: 'Pair the product story with the operational or advisory services that support customer outcomes.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'integrations',
    title: 'Integrations',
    description: 'Integration archive page for partner apps and connected workflows.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Integrations',
          title: 'Integrations',
          description: 'Show the tools your platform connects with and explain how those connections create value.'
        }
      },
      {
        type: 'integration-grid',
        intro: {
          eyebrow: 'Connected tools',
          title: 'Built to fit into your workflow',
          description: 'Integration cards work well for partner ecosystems, API-powered extensions, and product compatibility pages.'
        },
        items: integrations
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'Keep related service navigation visible lower in the funnel.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'pricing',
    title: 'Pricing',
    description: 'Pricing page with card-based plans and feature comparison.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Pricing',
          title: 'Choose the <span class="text-primary">perfect</span> plan that fits you',
          description: 'A clear pricing page with plans, comparison rows, and supporting trust-building content.'
        }
      },
      {
        type: 'pricing',
        intro: {
          eyebrow: 'Our pricing',
          title: 'Our pricing',
          description: 'Choose a plan for your current team size, workflow complexity, and support expectations.'
        },
        monthly: monthlyPlans,
        yearly: yearlyPlans,
        compact: true
      },
      {
        type: 'compare',
        intro: {
          eyebrow: 'Compare plans',
          title: 'Compare and select the best plan',
          description: 'Use the table to reduce hesitation and clarify which tier is right for each buyer.'
        },
        rows: compareRows,
        planLabels: ['Intro', 'Base', 'Popular', 'Enterprise']
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'Carry supporting services through to the pricing stage for buyers who need extra help.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'faq',
    title: 'FAQ',
    description: 'Frequently asked questions page for product, billing, and onboarding.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'FAQ',
          title: 'Frequently <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">asked</span> questions',
          description: 'A clean support page layout with space for the most common onboarding, billing, and product questions.'
        }
      },
      {
        type: 'faq',
        intro: {
          eyebrow: 'Help center',
          title: 'Answers to the questions that come up most often',
          description: 'Use this section to reduce support friction before users even reach your contact form.'
        },
        items: faqs
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'Continue guiding visitors toward relevant solutions after they browse support content.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'testimonials',
    title: 'Testimonials',
    description: 'Dedicated testimonial archive with portrait-driven proof blocks.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Testimonials',
          title: 'Testimonials',
          description: 'A social-proof page designed to make customer outcomes feel tangible and credible.'
        }
      },
      {
        type: 'testimonials',
        intro: {
          eyebrow: 'Customer stories',
          title: 'What customers say after shipping with SaaSonic',
          description: 'Use portrait cards for a high-volume proof page or switch to the slider layout on homepages.'
        },
        items: testimonials
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'Blend credibility and conversion by surfacing your services after the proof layer.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'contact-us',
    title: 'Contact Us',
    description: 'Contact page with details and a demo-focused inquiry form.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Contact us',
          title: "Got queries? Let's chat",
          description: 'A contact layout built for demos, pricing inquiries, partnerships, and implementation questions.'
        }
      },
      {
        type: 'contact',
        intro: {
          eyebrow: 'Reach out',
          title: 'Contact our team',
          description: 'We usually respond within one business day for product questions and implementation requests.'
        },
        items: contactItems,
        image: image('contact-us.jpg'),
        imageAlt: 'Contact page image',
        formTitle: 'Tell us what you need',
        formDescription: 'Share a bit about your company, goals, or project requirements and we will point you in the right direction.',
        fields: [
          { label: 'Full name', name: 'name', placeholder: 'Enter your name' },
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your email' },
          { label: 'Company', name: 'company', placeholder: 'Company name' },
          { label: 'Budget', name: 'budget', placeholder: 'Estimated budget' },
          { label: 'Message', name: 'message', type: 'textarea', placeholder: 'Tell us about your goals' }
        ],
        submitLabel: 'Send message'
      }
    ]
  },
  {
    slug: 'our-team',
    title: 'Our Team',
    description: 'Team archive page with portraits and role descriptions.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Our team',
          title: 'Our team',
          description: 'Introduce the people shaping your product, customer experience, design, and delivery.'
        }
      },
      {
        type: 'team',
        intro: {
          eyebrow: 'Meet the team',
          title: 'The people behind SaaSonic',
          description: 'Portrait cards make this section adaptable for startup teams, agency rosters, or product leadership showcases.'
        },
        items: team
      },
      {
        type: 'service-grid',
        intro: {
          eyebrow: 'Services',
          title: 'Our services to help your business succeed',
          description: 'Pair the team with the services they help deliver.'
        },
        items: services.slice(0, 3)
      }
    ]
  },
  {
    slug: 'blog',
    title: 'Blog',
    description: 'Insight and article archive page for SaaS growth and product content.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Blog',
          title: 'The latest insights for you from us',
          description: 'A flexible publishing layout for SaaS teams that use content to educate, convert, and support product adoption.'
        }
      },
      {
        type: 'blog',
        intro: {
          eyebrow: 'Most popular articles',
          title: 'Most popular articles',
          description: 'A featured article layout with supporting archive cards for category and author detail pages.'
        },
        featured: blogPosts[0],
        items: blogPosts.slice(1)
      }
    ]
  },
  {
    slug: 'request-a-demo',
    title: 'Request a Demo',
    description: 'Demo booking page with a conversion-focused hero form.',
    sections: [
      {
        type: 'request-demo',
        subtitle: 'Product demo',
        heading: 'Request a free 1-on-1 demo',
        paragraph: 'Experience firsthand how our platform can transform your workflow and significantly enhance productivity. Complete the form to get started.',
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
      {
        type: 'logo-strip',
        logos: homeOneLogos
      }
    ]
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    description: 'Privacy policy page with reusable legal content blocks.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Privacy policy',
          title: 'Privacy policy',
          description: 'A clean legal layout for platform, product, or marketplace privacy information.'
        }
      },
      {
        type: 'legal',
        intro: {
          eyebrow: 'Policy',
          title: 'How we handle your information',
          description: 'These sections are structured for readability and easy editing through static TypeScript content.'
        },
        blocks: privacyBlocks
      }
    ]
  },
  {
    slug: 'terms-conditions',
    title: 'Terms & Conditions',
    description: 'Terms and conditions page with reusable legal content blocks.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Terms & conditions',
          title: 'Terms & conditions',
          description: 'Use the legal template for licensing, product terms, platform conditions, and related documentation.'
        }
      },
      {
        type: 'legal',
        intro: {
          eyebrow: 'Terms',
          title: 'Use, licensing, and platform expectations',
          description: 'Clear sections and headline hierarchy make the page easier to maintain and scan.'
        },
        blocks: termsBlocks
      }
    ]
  },
  {
    slug: 'template-info/style-guide',
    title: 'Style Guide',
    description: 'Utility page demonstrating reusable typography, card, and section patterns.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Template info',
          title: 'Style guide',
          description: 'A utility route that showcases the main visual language, reusable modules, and card treatments.'
        }
      },
      {
        type: 'feature-grid',
        intro: {
          eyebrow: 'Components',
          title: 'Core visual primitives used across the theme',
          description: 'Use the style guide to communicate the theme system to buyers or internal stakeholders.'
        },
        items: [
          { title: 'Hero sections', description: 'Large editorial headings, supporting copy, CTA pairs, and layered images.' },
          { title: 'Card systems', description: 'Consistent rounded cards for services, blog posts, testimonials, and pricing.' },
          { title: 'Utility pages', description: 'Legal, auth, and template info routes with matching typography and spacing.' }
        ]
      }
    ]
  },
  {
    slug: 'template-info/licenses',
    title: 'Licenses',
    description: 'License information page for bundled assets and theme usage.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Template info',
          title: 'Licenses',
          description: 'A simplified legal information page for asset, typeface, and theme licensing notes.'
        }
      },
      {
        type: 'legal',
        intro: {
          eyebrow: 'Included assets',
          title: 'Licensing notes for bundled resources',
          description: 'Adjust these blocks to match the marketplace or internal licensing model you distribute under.'
        },
        blocks: [
          {
            title: 'Theme license',
            paragraphs: [
              'This Astro theme is intended for marketplace or end-client website implementation use.',
              'Redistribution as a competing theme, starter, or template product is not permitted unless specifically licensed.'
            ]
          },
          {
            title: 'Images and demo content',
            paragraphs: [
              'Bundled assets are included for demo purposes and may require replacement depending on your final distribution model.',
              'Review the image and media rights for the marketplace where the product is sold.'
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'template-info/changelog',
    title: 'Changelog',
    description: 'Changelog page for theme updates and release notes.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Template info',
          title: 'Changelog',
          description: 'A clean timeline-style utility page for update history, release notes, and product milestones.'
        }
      },
      {
        type: 'legal',
        intro: {
          eyebrow: 'Release notes',
          title: 'Latest updates',
          description: 'A structured content layout suitable for marketplace update notes and version summaries.'
        },
        blocks: [
          {
            title: 'Version 1.0.0',
            paragraphs: [
              'Initial Astro release with reusable Tailwind-only components, static TypeScript content, and local asset handling.',
              'Includes marketing pages, utility pages, auth layouts, sample detail pages, and responsive imagery.'
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'user-authentication/sign-up',
    title: 'Sign Up',
    description: 'Create account page using the reusable auth layout.',
    footerVariant: 'simple',
    sections: [
      {
        type: 'auth',
        intro: {
          eyebrow: 'Create account',
          title: 'Create new account',
          description: 'Start your trial and invite your team when you are ready.'
        },
        sideTitle: 'Build your workspace with confidence',
        sideDescription: 'This auth layout mirrors the same visual language as the marketing site so account creation feels cohesive.',
        sideImage: image('user-account.svg'),
        fields: [
          { label: 'Full name', name: 'name', placeholder: 'Your full name' },
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Your email address' },
          { label: 'Password', name: 'password', type: 'password', placeholder: 'Create a password' }
        ],
        submitLabel: 'Create account',
        helperLinks: [
          { label: 'Already have an account? Log in', href: '/user-authentication/log-in' }
        ]
      }
    ]
  },
  {
    slug: 'user-authentication/log-in',
    title: 'Log In',
    description: 'Log in page using the reusable auth layout.',
    footerVariant: 'simple',
    sections: [
      {
        type: 'auth',
        intro: {
          eyebrow: 'Log in',
          title: 'Log in to your account',
          description: 'Welcome back. Continue where you left off.'
        },
        sideTitle: 'Access reporting, workflows, and team updates',
        sideDescription: 'Use this screen for member sign-in, client dashboards, or a gated product area.',
        sideImage: image('password.svg'),
        fields: [
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Your email address' },
          { label: 'Password', name: 'password', type: 'password', placeholder: 'Your password' }
        ],
        submitLabel: 'Log in',
        helperLinks: [
          { label: 'Forgot password?', href: '/user-authentication/forgot-password' },
          { label: 'Need an account? Sign up', href: '/user-authentication/sign-up' }
        ]
      }
    ]
  },
  {
    slug: 'user-authentication/forgot-password',
    title: 'Forgot Password',
    description: 'Password reset page using the reusable auth layout.',
    footerVariant: 'simple',
    sections: [
      {
        type: 'auth',
        intro: {
          eyebrow: 'Forgot password',
          title: 'Forgot password?',
          description: 'Enter your email and we will send you a secure password reset link.'
        },
        sideTitle: 'Recover access quickly',
        sideDescription: 'Use the same layout for password recovery, invite confirmation, or magic-link flows.',
        sideImage: image('email.svg'),
        fields: [
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Your email address' }
        ],
        submitLabel: 'Send reset link',
        helperLinks: [
          { label: 'Back to log in', href: '/user-authentication/log-in' }
        ]
      }
    ]
  },
  {
    slug: 'detail_services',
    title: 'Service Detail',
    description: 'Sample service detail page.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Service detail',
          title: 'Keyword research',
          description: 'A focused detail page you can reuse for services, solutions, or consulting offers.'
        }
      },
      {
        type: 'split',
        image: image('service-details.jpg'),
        imageAlt: 'Service detail image',
        title: 'Discover the keywords that unlock demand',
        content: [
          'Use this page to explain the methodology, deliverables, and outcomes behind a signature service.',
          'The flexible split layout works equally well for agency services, productized offers, or solution-specific landing pages.'
        ],
        bullets: ['Search intent mapping', 'Competitive gap analysis', 'Content opportunity sizing', 'Priority keyword sets']
      }
    ]
  },
  {
    slug: 'detail_features',
    title: 'Feature Detail',
    description: 'Sample feature detail page.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Feature detail',
          title: 'Automated reports',
          description: 'A feature detail layout for explaining the value and workflow of a single product capability.'
        }
      },
      {
        type: 'split',
        image: image('feature-details.jpg'),
        imageAlt: 'Feature detail image',
        title: 'Manage your financial reports with confidence',
        content: [
          'Explain how one feature solves a real workflow problem, what changes for the user, and how it fits into the product ecosystem.',
          'The same template can also power use-case pages or advanced product capability pages.'
        ],
        reverse: true
      }
    ]
  },
  {
    slug: 'detail_integrations',
    title: 'Integration Detail',
    description: 'Sample integration detail page.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Integration detail',
          title: 'Integrate SaaSonic',
          description: 'A reusable integration detail page for partner apps, APIs, and workflow syncs.'
        }
      },
      {
        type: 'split',
        image: image('integration-details.jpg'),
        imageAlt: 'Integration detail image',
        title: 'Create a cleaner operating system across your tools',
        content: [
          'Describe how the integration works, who it is for, and the outcomes it unlocks for operations and reporting teams.',
          'Use callouts, logos, or checklist bullets to reinforce compatibility and implementation speed.'
        ]
      }
    ]
  },
  {
    slug: 'detail_post',
    title: 'Post Detail',
    description: 'Sample blog article detail page.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Article',
          title: 'How to build a SaaS launch funnel that actually converts',
          description: 'A sample editorial detail route for long-form content, guides, and thought leadership.'
        }
      },
      {
        type: 'legal',
        intro: {
          eyebrow: 'Article body',
          title: 'Editorial content block',
          description: 'Use the legal-style prose layout for blog content when you want tight typography and low visual noise.'
        },
        blocks: [
          {
            title: 'Build around buyer momentum',
            paragraphs: [
              'Start with a headline that connects to a concrete pain point, then move quickly into proof, workflow clarity, and low-friction next steps.',
              'The goal of the launch funnel is not just to describe your product, but to help the right buyer picture themselves succeeding with it.'
            ]
          }
        ]
      }
    ]
  },
  {
    slug: 'detail_author',
    title: 'Author Detail',
    description: 'Sample author archive page.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Author',
          title: 'Ethan Ramirez',
          description: 'A sample author profile page for editorial or thought-leadership-heavy websites.'
        }
      },
      {
        type: 'team',
        intro: {
          eyebrow: 'Written by',
          title: 'Articles from Ethan Ramirez',
          description: 'Use a single-team-card layout plus blog archive cards for author pages.'
        },
        items: [team[0]]
      },
      {
        type: 'blog',
        intro: {
          eyebrow: 'Latest posts',
          title: 'Recent writing',
          description: 'Highlight articles associated with a specific author, operator, or internal team lead.'
        },
        items: blogPosts.slice(0, 3)
      }
    ]
  },
  {
    slug: 'detail_blog-categories',
    title: 'Blog Category',
    description: 'Sample blog category archive page.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Category',
          title: 'Growth insights',
          description: 'A category archive template for organizing content by theme, funnel stage, or audience.'
        }
      },
      {
        type: 'blog',
        intro: {
          eyebrow: 'Category posts',
          title: 'Articles in this category',
          description: 'Reuse the card archive pattern for categories, tags, resources, or newsroom pages.'
        },
        items: blogPosts
      }
    ]
  },
  {
    slug: '401',
    title: 'Protected Page',
    description: 'Simple protected page message.',
    footerVariant: 'simple',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: '401',
          title: 'Protected page',
          description: 'You need the appropriate permissions to access this page.'
        }
      }
    ]
  }
];
