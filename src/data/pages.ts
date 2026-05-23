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
  serviceDetailFaqs,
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
  title: 'Ready to experience the future of<br>business technology?',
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
    footerVariant: 'marketing',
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
          title: 'Our services to help your<br> business succeed',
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
          title: 'Our services to help your<br> business succeed',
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
          title: 'Our services to help your<br> business succeed',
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
        pt: 100,
        pb: 50,
        hero: {
          eyebrow: 'Features',
          title: 'Powerful <span class="bg-[#029c78] text-white rounded-2xl px-3 inline-block">features</span> to boost your business',
          description: 'Elevate your business with powerful features designed to propel growth. Stay ahead of the competition with our tailored solutions.'
        }
      },
      {
        type: 'feature-split',
        pt: 50, pb: 50,
        eyebrow: 'Realtime Analytics',
        heading: 'Streamline your business process with our intuitive',
        subheading: 'Key benefits of using our analysis app',
        description: 'Stop analyzing endless amounts of stats and log data. Save hours of work and get powerful, deep intelligence with only a few clicks.',
        bullets: ['Improved Efficiency', 'Cost Savings', 'Risk Management'],
        image: image('feature-one-thunb-two.png'),
        imageAlt: 'Realtime analytics dashboard',
        cta: { label: 'Learn more', href: '/detail_features' }
      },
      {
        type: 'feature-split',
        pt: 50, pb: 50,
        eyebrow: 'All-Time Contact',
        heading: 'Enhance your customer experience with us',
        subheading: 'Full safety & identity verification',
        description: 'This sophisticated platform enables you to send precisely targeted emails, ensuring that your users receive tailored communications, ultimately converting them into valuable customers.',
        bullets: [
          'Round the clock support.',
          'Simple to use and easily scalable for industry standard.',
          'Deep integration with other major third-party services.'
        ],
        image: image('feature-two-thunb-two.png'),
        imageAlt: 'All-time contact interface',
        reverse: true,
        cta: { label: 'Learn more', href: '/detail_features' }
      },
      {
        type: 'feature-split',
        pt: 50, pb: 50,
        eyebrow: 'Automated Reports',
        heading: 'Manage your financial reports with us',
        subheading: "It's generates reports automatically without the need for manual intervention.",
        description: 'The purpose of automated reports is to streamline data analysis, save time, reduce human error, and ensure that stakeholders have access to up-to-date information.',
        bullets: [
          'Data Sources and Data Analysis',
          'Customization and Distribution',
          'Data Visualization and Schedule'
        ],
        image: image('feature-three-thunb-two.png'),
        imageAlt: 'Automated financial reports',
        cta: { label: 'Learn more', href: '/detail_features' }
      },
      {
        type: 'service-grid',
        pt: 50, pb: 100,
        intro: {
          eyebrow: 'Supporting services',
          title: 'Our services to help your<br> business succeed',
          description: 'These pivotal offerings form the backbone of our activities, ensuring seamless functionality and driving the success of our endeavors.'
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
          title: 'Our services to help your<br> business succeed',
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
          title: 'Our Pricing',
          description: 'Explore our transparent pricing model designed to suit your needs. Discover cost-effective solutions without compromising on quality.'
        },
        monthly: homeOneMonthlyPlans,
        yearly: homeOneYearlyPlans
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
          title: 'Our services to help your<br> business succeed',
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
          title: 'Our services to help your<br> business succeed',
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
          title: 'Our services to help your<br> business succeed',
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
        items: contactItems,
        fields: [
          { label: 'Name of the company', name: 'company', placeholder: 'Enter your company name' },
          { label: 'Address', name: 'address', placeholder: 'Enter your address' },
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your email' },
          { label: 'Phone', name: 'phone', type: 'tel', placeholder: 'Enter your phone number' },
          { label: 'Message', name: 'message', type: 'textarea', placeholder: 'Let us know how we can assist you' }
        ],
        submitLabel: 'Submit'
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
          title: 'Our services to help your<br> business succeed',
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
          description: 'Extensive design guidelines encompassing color palettes, typography selections, and essential design components.'
        }
      },
      { type: 'style-guide' }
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
        type: 'licenses-cards',
        items: [
          {
            title: 'Images',
            description: 'All images are sourced from Freepik. Find the Freepik license information here.',
            href: 'https://www.freepik.com/standard-license'
          },
          {
            title: 'Font',
            description: 'The SaaSonic template uses Google fonts. Find DM Sans font license info here.',
            href: 'https://fonts.google.com/specimen/DM+Sans/license'
          },
          {
            title: 'Illustrations',
            description: 'The SaaSonic template uses Blush illustrations. Find Blush Design license information here.',
            href: 'https://blush.design/license'
          },
          {
            title: 'Icons',
            description: 'The SaaSonic template uses SVG image format for all Icon font icons. Find license information here.'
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
    footerVariant: 'with-cta',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          title: 'Create new account',
          description: 'Join our community of innovative leaders transforming enterprise management and growth. Take the first step towards business excellence. Sign up now!'
        }
      },
      {
        type: 'auth',
        variant: 'card',
        intro: {
          title: 'Get started!'
        },
        fields: [
          { label: 'Name', name: 'name', placeholder: 'Enter your name', half: true },
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your e-mail', half: true },
          { label: 'Password', name: 'password', type: 'password', placeholder: 'Enter your password' },
          { label: 'Confirm password', name: 'confirm_password', type: 'password', placeholder: 'Confirm your password' }
        ],
        submitLabel: 'Register',
        termsText: 'I agree to the <a href="/legal/terms" class="font-bold underline">Terms &amp; Conditions</a> and <a href="/legal/privacy" class="font-bold underline">Privacy Policy</a>',
        helperPrefix: 'Already have an account?',
        helperLinks: [
          { label: 'Login here', href: '/user-authentication/log-in' }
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
        variant: 'card',
        intro: {
          title: 'Get started!'
        },
        fields: [
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your e-mail' },
          { label: 'Password', name: 'password', type: 'password', placeholder: 'Enter your password' }
        ],
        forgotPasswordHref: '/user-authentication/forgot-password',
        submitLabel: 'Log In',
        helperPrefix: "Don't have an account?",
        helperLinks: [
          { label: 'Sign up', href: '/user-authentication/sign-up' }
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
        variant: 'card',
        intro: {
          title: ''
        },
        fields: [
          { label: 'Email', name: 'email', type: 'email', placeholder: 'Enter your e-mail' },
          { label: 'New password', name: 'password', type: 'password', placeholder: 'Enter your password' },
          { label: 'Confirm password', name: 'confirm_password', type: 'password', placeholder: 'Confirm your password' }
        ],
        submitLabel: 'Recover Password'
      }
    ]
  },
  {
    slug: 'detail_services',
    title: 'Keyword research',
    description: 'Discovering the optimal keywords for your business is important for attracting the right audience.',
    sections: [
      {
        type: 'breadcrumb',
        hero: {
          eyebrow: 'Service detail',
          title: 'Keyword research',
          description: 'Discovering the optimal keywords for your business is important for attracting the right audience'
        }
      },
      {
        type: 'service-detail',
        activeTitle: 'Keyword research',
        heading: 'Keyword research is a critical component of search engine optimization (SEO) & content marketing.',
        intro: 'It involves identifying and analyzing the words and phrases that people use when searching for information, products, or services online. The goal of keyword research is to understand the language and topics that are relevant to your target audience and to optimize your online content to match those keywords. Here are some key details about keyword research:',
        items: [
          {
            title: 'Keyword types',
            description: 'As the digital landscape continues to evolve, staying attuned to emerging keyword trends becomes imperative for maintaining relevance and engagement.'
          },
          {
            title: 'Why keyword research matters',
            description: 'Keyword research is a pivotal aspect of any successful online presence. It serves as the foundation for creating content that resonates with the target audience and attracts organic traffic.'
          },
          {
            title: 'Tools for keyword research',
            description: 'Several tools can aid in this process. One popular choice is Google Keyword Planner, which provides insights into search volumes, competition, and suggested keywords. SEMrush is another powerful tool that offers a comprehensive analysis of keywords, and even helps identify new opportunities.'
          },
          {
            title: 'Steps in keyword research',
            description: 'The initial step is to brainstorm and generate a list of potential keywords related to your business or content. Subsequently, you can utilize various tools, such as Google Keyword Planner or other third-party options, to analyze the search volume and competition for each keyword.'
          },
          {
            title: 'Keyword metrics',
            description: 'Keyword metrics play a pivotal role in assessing the effectiveness of online content. By analyzing these metrics, digital marketers and creators can gain valuable insights into the performance of specific keywords.'
          }
        ],
        image: image('service-image-one.jpg'),
        imageAlt: 'Keyword research service detail',
        caption: 'Effective keyword research is essential for optimizing your online presence and attracting the right audience to your website or content. It can help you stay competitive in the digital landscape and reach your target audience effectively.'
      },
      {
        type: 'faq',
        twoColumn: true,
        intro: { title: 'Frequently asked questions' },
        items: serviceDetailFaqs
      },
      {
        type: 'testimonials',
        intro: { title: 'What our clients say' },
        items: testimonials.slice(0, 2),
        slider: true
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
    title: 'Navigate analytics excellence for smart data moves',
    description: 'Achieving analytics excellence involves harnessing data effectively to make informed decisions.',
    sections: [
      {
        type: 'blog-detail',
        category: 'Analytics',
        categoryColor: '#ff7659',
        title: 'Navigate analytics excellence for smart data moves',
        date: 'February 1, 2024',
        heroImage: image('webflow-blog-hero.jpg'),
        heroImageAlt: 'Navigate analytics excellence for smart data moves',
        body: [
          {
            paragraphs: [
              'Achieving analytics excellence involves harnessing data effectively to make informed decisions. By employing smart data moves, organizations can unlock valuable insights that drive growth and innovation.',
              'The journey toward analytics excellence begins with a clear understanding of your data landscape. Organizations must assess the quality, volume, and variety of data they possess, ensuring that data collection processes are robust and reliable. This foundation enables more accurate analysis and better decision-making across all levels of the business.'
            ]
          },
          {
            heading: 'Fueling analytics success',
            paragraphs: [
              'Advanced analytics tools and technologies play a pivotal role in extracting meaningful patterns from complex datasets. Machine learning algorithms and artificial intelligence can automate the analysis process, identifying trends and anomalies that would be impossible to detect manually. These capabilities allow businesses to respond more quickly to market changes and customer needs.',
              'A culture of data-driven decision-making is essential for sustaining analytics excellence. This means investing in training and development so that employees at all levels understand how to interpret and use data effectively. When everyone in an organization speaks the language of data, collaboration improves and insights are more readily acted upon.'
            ]
          },
          {
            heading: 'Adapting to dynamic insights',
            paragraphs: [
              'As business environments evolve, so too must your analytics strategies. Agile analytics practices allow organizations to adapt quickly to new data sources, changing market conditions, and emerging technologies. By building flexible data pipelines and modular analytics frameworks, teams can iterate faster and maintain relevance in a constantly shifting landscape.',
              'Visualization and storytelling are often underestimated components of analytics excellence. Raw numbers and complex models need to be communicated in ways that resonate with decision-makers who may not have a technical background. Effective dashboards, clear narratives, and well-designed reports bridge the gap between data science and strategic action.'
            ]
          },
          {
            heading: 'Ensuring trust and compliance',
            paragraphs: [
              'Data governance and compliance are non-negotiable elements of any analytics strategy. Organizations must establish clear policies for data access, usage, and privacy to build trust with customers and regulators alike. Robust governance frameworks not only mitigate risk but also enhance the credibility of your analytics outputs.',
              'Ultimately, analytics excellence is a continuous journey rather than a fixed destination. By committing to ongoing learning, investing in the right tools and talent, and fostering a culture that values evidence-based decisions, organizations can consistently turn data into a strategic asset that fuels long-term success.'
            ]
          }
        ],
        conclusion: {
          heading: 'Conclusion',
          paragraph: 'Whether it\'s through internal awards programs, public recognition, or simply fostering a culture where data-driven wins are celebrated and shared, creating positive reinforcement loops can sustain momentum and inspire continued innovation across your analytics teams.'
        },
        author: {
          name: 'Megan Woods',
          role: 'Data Analyst, Diseco',
          avatar: image('webflow-author-megan.jpg')
        },
        relatedPosts: [blogPosts[3], blogPosts[4], blogPosts[5], blogPosts[6]]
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
