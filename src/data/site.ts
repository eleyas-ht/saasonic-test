import { PUBLIC_SITE_URL } from 'astro:env/client';
import { image } from '../lib/images';
import type {
  CardItem,
  FaqItem,
  FeatureDetailData,
  IntegrationData,
  LinkItem,
  NavGroup,
  PricingPlan,
  ServiceDetailData,
  SocialLink,
  Testimonial,
  ContactItem
} from '../lib/types';

// Update twitterHandle to your real Twitter/X handle before deploying.
export const siteMeta = {
  name: 'Saasonic',
  description: 'Saasonic — a modern SaaS marketing theme built with Astro and Tailwind CSS.',
  siteUrl: PUBLIC_SITE_URL,
  logoUrl: '/favicon.png',
  twitterHandle: '@saasonic'
};

export const nav: NavGroup[] = [
  {
    label: 'Home',
    links: [
      { label: 'Home One', href: '/' },
      { label: 'Home Two', href: '/home-two' }
    ]
  },
  { label: 'About Us', href: '/about-us' },
  { label: 'Services', href: '/our-services' },
  { label: 'Features', href: '/our-features' },
  {
    label: 'Pages',
    mega: [
      {
        sections: [
          {
            heading: 'Pages',
            links: [
              { label: 'Integrations', href: '/integrations' },
              { label: 'Our Team', href: '/our-team' },
              { label: 'Pricing', href: '/pricing' },
              { label: 'FAQ', href: '/faq' },
              { label: 'Testimonials', href: '/testimonials' },
              { label: 'Request a Demo', href: '/request-a-demo' },
              { label: 'Contact Us', href: '/contact-us' },
              { label: 'Create Account', href: '/user-authentication/sign-up' },
              { label: 'Log In', href: '/user-authentication/log-in' },
              { label: 'Forgot Password', href: '/user-authentication/forgot-password' }
            ]
          }
        ]
      },
      {
        sections: [
          {
            heading: 'CMS pages',
            links: [
              { label: 'Blog Single', href: '/detail_post' },
              { label: 'Services Single', href: '/detail_services' },
              { label: 'Features Single', href: '/detail_features' },
              { label: 'Integration Single', href: '/detail_integrations' }
            ]
          },
          {
            heading: 'Utility pages',
            links: [
              { label: '404 Page', href: '/404' },
              { label: 'Style Guide', href: '/template-info/style-guide' },
              { label: 'Licenses', href: '/template-info/licenses' },
              { label: 'Changelog', href: '/template-info/changelog' }
            ]
          }
        ]
      }
    ]
  },
  { label: 'Blog', href: '/blog' }
] as const;

export const footerServices: LinkItem[] = [
  { label: 'Keyword research', href: '/services/keyword-research' },
  { label: 'Digital marketing', href: '/services/digital-marketing' },
  { label: 'Paid advertising', href: '/services/paid-advertising' },
  { label: 'App development', href: '/services/app-development' }
];

export const footerAbout: LinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' }
];

export const footerUtilities: LinkItem[] = [
  { label: 'Style Guide', href: '/template-info/style-guide' },
  { label: 'Licenses', href: '/template-info/licenses' },
  { label: 'Changelog', href: '/template-info/changelog' }
];

export const socials: SocialLink[] = [
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'Twitter', href: 'https://twitter.com/', icon: 'twitter' },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' }
];

export const features: CardItem[] = [
  {
    title: 'Realtime analytics',
    description: 'Stop analyzing endless amounts of stats and log data. Save hours of work and get deep intelligence with only a few clicks.',
    href: '/features/realtime-analytics',
    eyebrow: 'Core feature'
  },
  {
    title: 'All-time contact',
    description: 'Enhance your customer experience with smart, personalized messages tailored to the needs of every user segment.',
    href: '/features/all-time-contact',
    eyebrow: 'Core feature'
  },
  {
    title: 'Automated reports',
    description: 'Automated reports make analysis easier, save time, reduce errors, and keep stakeholders aligned with confident decisions.',
    href: '/features/automated-reports',
    image: image('feature-details-image-three.jpg'),
    alt: 'Automated reports feature image',
    eyebrow: 'Highlighted'
  }
];

export const services: CardItem[] = [
  {
    title: 'Keyword research',
    description: 'Discovering the optimal keywords for your business is important for attracting the right audience.',
    href: '/services/keyword-research',
    eyebrow: 'Growth',
    image: image('keyword-research.svg'),
    alt: 'Keyword research icon'
  },
  {
    title: 'Digital marketing',
    description: 'Boost your online impact and drive conversions with our expertly crafted digital marketing solutions.',
    href: '/services/digital-marketing',
    eyebrow: 'Growth',
    image: image('social-media-marketing.svg'),
    alt: 'Digital marketing icon'
  },
  {
    title: 'Paid advertising',
    description: 'Increase your business visibility and reach your ideal audience with focused paid advertising services.',
    href: '/services/paid-advertising',
    eyebrow: 'Growth',
    image: image('paid-advertising.svg'),
    alt: 'Paid advertising icon'
  },
  {
    title: 'App development',
    description: 'Transform your concepts into reality and elevate your digital presence with our app development expertise.',
    href: '/services/app-development',
    eyebrow: 'Build',
    image: image('Template-Feature-Image-4.svg'),
    alt: 'App development icon'
  },
  {
    title: 'Web development',
    description: 'Take advantage of our expert web development service to maximize the potential of your online presence.',
    href: '/services/web-development',
    eyebrow: 'Build',
    image: image('Template-Feature-Image-5.svg'),
    alt: 'Web development icon'
  },
  {
    title: 'UI/UX design',
    description: 'Count on us to translate your vision into an engaging reality that deeply connects with your audience.',
    href: '/services/ui-ux-design',
    eyebrow: 'Design',
    image: image('Template-Feature-Image-6.svg'),
    alt: 'UI/UX design icon'
  }
];

export const integrations: CardItem[] = [
  {
    title: 'SnapHub',
    eyebrow: 'Outbound Marketing',
    description: 'Innovative outbound marketing software that empowers businesses with powerful tools to reach their target audience effectively.',
    href: '/integrations/snaphub',
    image: image('logo-snaphub.svg'),
    alt: 'SnapHub logo'
  },
  {
    title: 'DeVNExT',
    eyebrow: 'HRM',
    description: 'Devnext is a comprehensive HRM software solution meticulously crafted to automate and optimize a wide range of HR processes within organizations.',
    href: '/integrations/devnext',
    image: image('logo-devnext.svg'),
    alt: 'DeVNExT logo'
  },
  {
    title: 'PrismX',
    eyebrow: 'DMS',
    description: 'Prismx aims to simplify document management processes and enhance productivity by providing a centralized platform for managing documents.',
    href: '/integrations/prismx',
    image: image('logo-prismx.svg'),
    alt: 'PrismX logo'
  },
  {
    title: 'diseco',
    eyebrow: 'HRM',
    description: 'Diseco is an all-encompassing HRM software solution designed to optimize various facets of human resource management within organizations.',
    href: '/integrations/diseco',
    image: image('logo-diseco.svg'),
    alt: 'diseco logo'
  },
  {
    title: 'QUESTO',
    eyebrow: 'CRM',
    description: 'Questo enables businesses to efficiently manage client connections, improve customer happiness, and optimize marketing initiatives.',
    href: '/integrations/questo',
    image: image('logo-questo.svg'),
    alt: 'QUESTO logo'
  },
  {
    title: 'DevSpy',
    eyebrow: 'DMS',
    description: 'Devspy is a Document Management System (DMS) software that organizes, stores, retrieves, and transfers digital documents inside businesses.',
    href: '/integrations/devspy',
    image: image('logo-devspy.svg'),
    alt: 'DevSpy logo'
  },
  {
    title: 'CODEZAP',
    eyebrow: 'ESP',
    description: 'Codezap empowers businesses to create engaging email campaigns, nurture customer relationships, and drive results with its intuitive interface.',
    href: '/integrations/codezap',
    image: image('logo-codezap.svg'),
    alt: 'CODEZAP logo'
  },
  {
    title: 'DATACHECK',
    eyebrow: 'Outbound Marketing',
    description: "Whether it's social media outreach or direct mail campaigns, Datacheck simplifies the process and maximizes ROI for businesses of all sizes.",
    href: '/integrations/datacheck',
    image: image('logo-datacheck.svg'),
    alt: 'DATACHECK logo'
  },
  {
    title: 'ROVERZ',
    eyebrow: 'CRM',
    description: 'Roverz is a CRM that is the ultimate solution to enhance customer relationships, boost sales efficiency, and drive sustainable growth.',
    href: '/integrations/roverz',
    image: image('logo-roverz.svg'),
    alt: 'ROVERZ logo'
  }
];

export const integrationDetails: IntegrationData[] = [
  {
    slug: 'snaphub',
    name: 'Snaphub',
    category: 'Outbound Marketing',
    logo: image('logo-snaphub.svg'),
    stepsIntro: "Integrating Snaphub with our SaaS solution can significantly amplify your marketing efforts. Here's a streamlined process to seamlessly integrate the two platforms:",
    steps: [
      { title: 'Create a workspace', description: 'Enter your email and set up the workspace. Choose a workspace name and customize it as needed.' },
      { title: 'Set up notifications', description: 'Define which activities trigger Snaphub notifications. Customize notification preferences for each channel.' },
      { title: 'Data connection establishment', description: 'Define the data flow between the Outbound Marketing Software and the SaaS solution. Determine the types of data to be exchanged, such as customer profiles, campaign analytics, or lead information.' },
      { title: 'Link Snaphub Channels', description: 'In the settings, find the Snaphub integration section. Link specific Snaphub channels to corresponding projects.' },
      { title: 'Automation and synchronization', description: 'Set up automated processes for data synchronization and updates between our software and the SaaS solution. This can include scheduled data transfers or real-time synchronization based on user actions.' }
    ],
    details: {
      title: 'Here are some key details about Snaphub',
      intro: 'Snaphub is designed to empower businesses with comprehensive marketing tools and analytics capabilities. Snaphub offers a range of features, including email marketing, social media management, and campaign tracking, all within a user-friendly interface. With its intuitive interface and robust features, Snaphub empowers marketers to craft compelling campaigns and seamlessly distribute them across multiple channels.',
      image: image('integration-image.jpg'),
      imageAlt: 'Snaphub integration workspace',
      body: "Snaphub prioritize user experience, ensuring that businesses can easily navigate the platform and leverage its full potential to drive marketing success. With robust analytics and reporting functionalities, Snaphub enables businesses to gain valuable insights into their marketing performance and optimize their strategies accordingly."
    },
    collaborate: {
      title: 'Collaborate effortlessly with Snaphub',
      paragraphs: [
        "Partnering with Snaphub expands your market reach and enhances your brand's visibility, helping you connect with a broader audience and drive business growth.",
        "Through collaboration, we exchange ideas, resources, and expertise, allowing both parties to leverage each other's strengths and drive mutual success. Together, we foster a dynamic environment for innovation, continually exploring new strategies and technologies to stay ahead of the competition and drive growth."
      ]
    }
  },
  {
    slug: 'devnext',
    name: 'DeVNExT',
    category: 'HRM',
    logo: image('logo-devnext.svg'),
    stepsIntro: "Integrating DeVNExT with our SaaS solution streamlines your human resource management. Here's how to get started with a seamless integration:",
    steps: [
      { title: 'Create a workspace', description: 'Register your organisation account and configure your HR workspace with your company details and team structure.' },
      { title: 'Configure HR modules', description: 'Enable the specific HRM modules you need — payroll, attendance, performance reviews — and align them with your current workflows.' },
      { title: 'Data connection establishment', description: 'Map employee data fields between DeVNExT and our platform to ensure accurate syncing of profiles, contracts, and records.' },
      { title: 'Link employee records', description: 'Import your existing employee directory and verify that all records are correctly matched and accessible in both systems.' },
      { title: 'Automate HR workflows', description: 'Set up automated triggers for onboarding, leave approvals, and payroll runs so that both platforms stay in sync without manual intervention.' }
    ],
    details: {
      title: 'Here are some key details about DeVNExT',
      intro: 'DeVNExT is a comprehensive HRM platform built to automate and optimise every stage of the employee lifecycle. From recruitment and onboarding through to performance management and offboarding, DeVNExT centralises all HR operations in a single, intuitive interface that scales with your organisation.',
      image: image('integration-image.jpg'),
      imageAlt: 'DeVNExT HR platform dashboard',
      body: 'The platform is designed with configurability in mind, allowing HR teams to tailor workflows, approval chains, and reporting dashboards to their exact needs. Real-time analytics give managers instant visibility into headcount, attrition, and engagement metrics, enabling faster, more informed people decisions.'
    },
    collaborate: {
      title: 'Collaborate effortlessly with DeVNExT',
      paragraphs: [
        'Partnering with DeVNExT brings powerful HR automation directly into your existing technology stack, reducing administrative overhead and freeing your team to focus on strategic people initiatives.',
        'Together, we create a connected HR ecosystem where data flows freely between systems, ensuring that every department — from finance to operations — has access to accurate, up-to-date workforce information at all times.'
      ]
    }
  },
  {
    slug: 'prismx',
    name: 'PrismX',
    category: 'DMS',
    logo: image('logo-prismx.svg'),
    stepsIntro: "Integrating PrismX with our platform centralises your document management. Follow these steps to connect the two systems quickly and securely:",
    steps: [
      { title: 'Create a workspace', description: 'Set up your PrismX organisation account and define your folder hierarchy and document categories to match your business structure.' },
      { title: 'Set document categories', description: 'Configure document types, metadata fields, and retention policies so that files are automatically classified when they enter the system.' },
      { title: 'Connect document storage', description: 'Link PrismX to your existing cloud storage or on-premise repositories so that all documents are indexed and searchable from one place.' },
      { title: 'Configure access controls', description: 'Define role-based permissions to ensure that users can only view, edit, or share documents that are relevant to their role and department.' },
      { title: 'Automate document flows', description: 'Create approval workflows, e-signature triggers, and automated archiving rules so that documents move through their lifecycle without manual handling.' }
    ],
    details: {
      title: 'Here are some key details about PrismX',
      intro: 'PrismX delivers enterprise-grade document management without the complexity. Its unified workspace brings together capture, storage, search, and collaboration tools so that teams can find the right document in seconds and act on it immediately, regardless of where it was originally created.',
      image: image('integration-image.jpg'),
      imageAlt: 'PrismX document management platform',
      body: 'Advanced version control and audit trails give compliance teams the confidence they need, while integrations with popular productivity suites mean that users never have to leave their preferred applications to access or update documents.'
    },
    collaborate: {
      title: 'Collaborate effortlessly with PrismX',
      paragraphs: [
        'Bringing PrismX into your workflow eliminates document silos and gives every team member instant access to the files they need, when they need them.',
        'Our joint integration ensures that documents created in any connected application are automatically captured, classified, and made available across the organisation, supporting faster decision-making and reducing compliance risk.'
      ]
    }
  },
  {
    slug: 'diseco',
    name: 'diseco',
    category: 'HRM',
    logo: image('logo-diseco.svg'),
    stepsIntro: "Connecting diseco to our platform gives you a unified view of your people operations. Here's the step-by-step process to get started:",
    steps: [
      { title: 'Create a workspace', description: 'Register your company on diseco and set up your organisational chart, departments, and reporting lines.' },
      { title: 'Import employee data', description: 'Upload your existing employee records via CSV or connect directly to your HRIS to pre-populate diseco with current workforce data.' },
      { title: 'Configure HR policies', description: 'Define leave types, working hours, holiday calendars, and disciplinary procedures so that diseco enforces your policies automatically.' },
      { title: 'Integrate payroll', description: 'Link diseco to your payroll provider or use the built-in payroll module to ensure that salary changes and deductions are calculated accurately each period.' },
      { title: 'Enable self-service', description: 'Activate the employee self-service portal so that staff can submit leave requests, update personal details, and view payslips without HR involvement.' }
    ],
    details: {
      title: 'Here are some key details about diseco',
      intro: 'diseco is an all-encompassing HRM platform designed to streamline every facet of human resource management. Its modular architecture lets organisations start with the features they need most and expand as their requirements grow, making it equally suitable for growing startups and established enterprises.',
      image: image('integration-image.jpg'),
      imageAlt: 'diseco HRM platform overview',
      body: 'Built-in analytics dashboards provide HR leaders with real-time visibility into workforce composition, absence trends, and performance metrics. Automated alerts flag compliance risks and policy violations before they escalate, keeping HR teams proactive rather than reactive.'
    },
    collaborate: {
      title: 'Collaborate effortlessly with diseco',
      paragraphs: [
        'Integrating diseco with our platform creates a single source of truth for all people data, reducing duplication and ensuring that every system reflects the current state of your workforce.',
        'The shared data model enables cross-functional reporting — giving finance, operations, and leadership the workforce insights they need to plan effectively and respond to change with confidence.'
      ]
    }
  },
  {
    slug: 'questo',
    name: 'QUESTO',
    category: 'CRM',
    logo: image('logo-questo.svg'),
    stepsIntro: "Integrating QUESTO with our SaaS platform puts your customer relationships at the centre of every workflow. Follow these steps to complete the setup:",
    steps: [
      { title: 'Create a workspace', description: 'Set up your QUESTO account, configure your sales pipeline stages, and invite your team members to their respective roles.' },
      { title: 'Import contacts', description: 'Sync your existing contact database into QUESTO, mapping custom fields to ensure that no lead or customer data is lost in the transition.' },
      { title: 'Connect CRM data', description: 'Establish the data bridge between QUESTO and our platform so that deal activity, customer interactions, and pipeline changes are reflected in real time.' },
      { title: 'Configure sales pipelines', description: 'Set up pipelines with custom stages, probabilities, and automation rules that match your existing sales process.' },
      { title: 'Automate follow-ups', description: 'Create trigger-based sequences that send personalised follow-up emails and tasks automatically when a deal reaches a defined stage.' }
    ],
    details: {
      title: 'Here are some key details about QUESTO',
      intro: 'QUESTO is a modern CRM built for teams that need flexibility without sacrificing simplicity. Its visual pipeline interface makes it easy to track every deal from first contact to closed-won, while built-in communication tools keep all customer interactions in one place and accessible to the whole team.',
      image: image('integration-image.jpg'),
      imageAlt: 'QUESTO CRM pipeline view',
      body: "QUESTO's reporting suite provides revenue forecasting, conversion analysis, and activity tracking out of the box. Teams can customise dashboards for individual roles, ensuring that reps see their pipeline while managers get the high-level metrics they need to coach and plan effectively."
    },
    collaborate: {
      title: 'Collaborate effortlessly with QUESTO',
      paragraphs: [
        'Connecting QUESTO to our platform means that customer data flows directly into your marketing, support, and billing workflows, creating a seamless experience from first touch to renewal.',
        'With shared customer intelligence across systems, every team — sales, marketing, and customer success — works from the same playbook, resulting in more consistent communication and stronger long-term relationships.'
      ]
    }
  },
  {
    slug: 'devspy',
    name: 'DevSpy',
    category: 'DMS',
    logo: image('logo-devspy.svg'),
    stepsIntro: "Integrating DevSpy with our platform gives your organisation a powerful document intelligence layer. Here's how to connect the two systems:",
    steps: [
      { title: 'Create a workspace', description: 'Register your DevSpy account, set up your organisation profile, and configure your primary document repositories.' },
      { title: 'Connect document sources', description: 'Link DevSpy to your email, cloud drives, and project management tools so that all documents are captured and indexed automatically.' },
      { title: 'Configure extraction rules', description: 'Define the data fields and metadata you want DevSpy to extract from incoming documents, ensuring consistent classification across all file types.' },
      { title: 'Set permission layers', description: 'Apply granular access controls so that sensitive documents are only visible to authorised users, with full audit logs of every access event.' },
      { title: 'Enable real-time sync', description: 'Activate the sync engine to ensure that document updates in either system are immediately reflected across all connected platforms.' }
    ],
    details: {
      title: 'Here are some key details about DevSpy',
      intro: 'DevSpy combines intelligent document capture with powerful search and audit capabilities, giving organisations complete visibility into how documents are created, shared, and accessed. Its AI-powered classification engine automatically tags and routes documents, dramatically reducing the time spent on manual filing and retrieval.',
      image: image('integration-image.jpg'),
      imageAlt: 'DevSpy document intelligence dashboard',
      body: "DevSpy's audit trail functionality provides a complete, tamper-proof record of every document interaction, making it straightforward to demonstrate compliance during audits. Customisable retention schedules ensure that documents are archived or deleted according to regulatory requirements without human intervention."
    },
    collaborate: {
      title: 'Collaborate effortlessly with DevSpy',
      paragraphs: [
        'Embedding DevSpy into your document workflows means that every file entering your organisation is immediately captured, classified, and made discoverable — regardless of how or where it arrived.',
        'The integration creates a unified document intelligence layer that supports better governance, faster information retrieval, and a significantly reduced risk of compliance gaps across your entire technology ecosystem.'
      ]
    }
  },
  {
    slug: 'codezap',
    name: 'CODEZAP',
    category: 'ESP',
    logo: image('logo-codezap.svg'),
    stepsIntro: "Connecting CODEZAP to our platform supercharges your email marketing with data-driven automation. Here's the setup process:",
    steps: [
      { title: 'Create a workspace', description: 'Set up your CODEZAP account, verify your sending domain, and configure your sender identity to ensure optimal deliverability.' },
      { title: 'Import subscriber lists', description: 'Sync your contact segments from our platform into CODEZAP, preserving tags, custom fields, and subscription preferences.' },
      { title: 'Design email templates', description: "Use CODEZAP's drag-and-drop builder to create reusable templates that match your brand guidelines and are optimised for all devices." },
      { title: 'Configure automation flows', description: 'Build trigger-based sequences — welcome series, re-engagement campaigns, post-purchase flows — that fire automatically based on user behaviour.' },
      { title: 'Monitor and optimise', description: 'Connect real-time send analytics back to our platform so that open rates, click-through rates, and conversions are visible alongside your other business metrics.' }
    ],
    details: {
      title: 'Here are some key details about CODEZAP',
      intro: 'CODEZAP is a full-featured email service provider built for marketers who want sophisticated automation without a steep learning curve. Its visual campaign builder, intelligent segmentation engine, and built-in A/B testing tools give teams everything they need to deliver the right message to the right person at exactly the right moment.',
      image: image('integration-image.jpg'),
      imageAlt: 'CODEZAP email campaign builder',
      body: "CODEZAP's deliverability infrastructure is built on a dedicated IP warming programme and real-time reputation monitoring, ensuring that campaigns consistently land in the inbox rather than the spam folder. Comprehensive analytics provide actionable insights at every stage of the customer journey."
    },
    collaborate: {
      title: 'Collaborate effortlessly with CODEZAP',
      paragraphs: [
        'Integrating CODEZAP gives your marketing team a powerful sending engine that draws directly on the customer data in our platform, enabling hyper-personalised campaigns at scale.',
        'The bidirectional sync means that engagement signals captured by CODEZAP — opens, clicks, unsubscribes — flow back into your customer profiles, enriching your data and enabling smarter targeting across every channel.'
      ]
    }
  },
  {
    slug: 'datacheck',
    name: 'DATACHECK',
    category: 'Outbound Marketing',
    logo: image('logo-datacheck.svg'),
    stepsIntro: "Integrating DATACHECK with our platform enables powerful multi-channel outbound campaigns. Follow these steps to connect both systems:",
    steps: [
      { title: 'Create a workspace', description: 'Register your DATACHECK account, set up your brand profile, and configure your preferred outbound channels — direct mail, social, or display.' },
      { title: 'Connect your audience data', description: 'Sync contact lists and audience segments from our platform into DATACHECK so that every campaign targets the right people from the start.' },
      { title: 'Build campaign assets', description: 'Create or upload your creative assets — mailers, ad copy, landing pages — and associate them with the relevant audience segments and goals.' },
      { title: 'Set campaign parameters', description: 'Define budgets, scheduling windows, frequency caps, and bid strategies to ensure that your campaigns are delivered efficiently.' },
      { title: 'Automate and measure', description: 'Activate automated optimisation rules and connect the ROI data back to our platform so that campaign performance is visible alongside your core business metrics.' }
    ],
    details: {
      title: 'Here are some key details about DATACHECK',
      intro: 'DATACHECK simplifies complex outbound marketing operations by consolidating social media outreach, direct mail, and display advertising into a single, unified platform. Its intelligent optimisation engine continuously adjusts campaign parameters based on real-time performance data, maximising the return on every pound of marketing spend.',
      image: image('integration-image.jpg'),
      imageAlt: 'DATACHECK outbound campaign dashboard',
      body: "DATACHECK's attribution modelling gives marketers a clear picture of which channels and messages are driving conversions, enabling confident budget allocation decisions. Cross-channel reporting makes it easy to demonstrate the full impact of outbound activity to stakeholders at every level of the business."
    },
    collaborate: {
      title: 'Collaborate effortlessly with DATACHECK',
      paragraphs: [
        'Connecting DATACHECK to our platform creates a closed-loop marketing system where audience data, campaign execution, and performance reporting all feed into a single source of truth.',
        'This integration empowers your marketing team to test and scale winning campaigns faster, eliminate wasted spend on underperforming channels, and consistently improve the efficiency of your outbound marketing investment.'
      ]
    }
  },
  {
    slug: 'roverz',
    name: 'ROVERZ',
    category: 'CRM',
    logo: image('logo-roverz.svg'),
    stepsIntro: "Integrating ROVERZ with our platform creates a powerful customer relationship engine at the heart of your operations. Here's how to set it up:",
    steps: [
      { title: 'Create a workspace', description: 'Set up your ROVERZ organisation, configure your account hierarchy, and invite your sales and customer success teams.' },
      { title: 'Import customer data', description: 'Migrate your existing customer records into ROVERZ, preserving deal history, communication logs, and custom field values.' },
      { title: 'Connect data sources', description: 'Link ROVERZ to your email, calendar, and support systems so that every customer interaction is automatically logged and attributed.' },
      { title: 'Build your pipeline', description: 'Configure deal stages, win probabilities, and task templates that reflect your actual sales process and customer success milestones.' },
      { title: 'Activate revenue intelligence', description: 'Enable the AI-powered forecasting and health scoring features so that your team receives early warnings about at-risk accounts and opportunities.' }
    ],
    details: {
      title: 'Here are some key details about ROVERZ',
      intro: 'ROVERZ is designed to give revenue teams a complete picture of every customer relationship, from the first marketing touch through to renewal and expansion. Its unified timeline brings together emails, calls, meetings, and support tickets so that every team member has full context before engaging with a customer.',
      image: image('integration-image.jpg'),
      imageAlt: 'ROVERZ CRM customer timeline',
      body: "ROVERZ's revenue intelligence layer uses machine learning to identify patterns in successful deals and surface actionable recommendations for at-risk accounts. Customisable playbooks guide reps through proven engagement sequences, ensuring consistent execution across the entire sales organisation."
    },
    collaborate: {
      title: 'Collaborate effortlessly with ROVERZ',
      paragraphs: [
        'Bringing ROVERZ into your technology stack gives every customer-facing team — sales, marketing, and support — a unified view of each account, eliminating handoff friction and ensuring a consistent customer experience.',
        'The deep integration between ROVERZ and our platform means that revenue insights flow directly into your planning and operations workflows, enabling leaders to make faster, more confident decisions about where to invest for growth.'
      ]
    }
  }
];

export const team: CardItem[] = [
  { title: 'Ethan Ramirez', description: 'Founder & CEO', image: image('ethan-ramirez.jpg'), alt: 'Ethan Ramirez' },
  { title: 'Sophia Nguyen', description: 'Manager', image: image('sophia-nguyen.jpg'), alt: 'Sophia Nguyen' },
  { title: 'Nolan Mitchell', description: 'UX Researcher', image: image('nolan-mitchell.jpg'), alt: 'Nolan Mitchell' },
  { title: 'Jackson Rivera', description: 'Senior UI Designer', image: image('jackson-rivera.jpg'), alt: 'Jackson Rivera' },
  { title: 'Zoe Turner', description: 'Developer', image: image('zoe-turner.jpg'), alt: 'Zoe Turner' },
  { title: 'Adrian Sullivan', description: 'Marketing', image: image('adrian-sullivan.jpg'), alt: 'Adrian Sullivan' }
];

export const blogPosts: CardItem[] = [
  {
    title: 'Navigate analytics excellence for smart data moves',
    description: 'Achieving analytics excellence involves harnessing data effectively to make informed decisions. By employing smart data moves, organizations can unlock valuable insights.',
    href: '/blog/navigate-analytics-excellence-for-smart-data-moves',
    image: image('webflow-blog-10.jpg'),
    alt: 'Navigate analytics excellence for smart data moves',
    eyebrow: 'Analytics',
    date: 'February 1, 2024'
  },
  {
    title: 'Strategic decision-making guide for business leaders',
    description: 'Strategic decision-making is crucial for business leaders. This guide provides frameworks and insights to help navigate complex choices and drive organizational success.',
    href: '/blog/strategic-decision-making-guide-for-business-leaders',
    image: image('webflow-blog-7.jpg'),
    alt: 'Strategic decision-making guide for business leaders',
    eyebrow: 'Business',
    date: 'February 1, 2024'
  },
  {
    title: 'Elevate your business game with analytics triumphs',
    description: 'Analytics triumphs can significantly elevate your business game. Discover how data-driven insights lead to smarter strategies and better outcomes across your organization.',
    href: '/blog/elevate-your-business-game-with-analytics-triumphs',
    image: image('webflow-blog-4.jpg'),
    alt: 'Elevate your business game with analytics triumphs',
    eyebrow: 'Analytics',
    date: 'February 1, 2024'
  },
  {
    title: 'The crucial role of customer retention in growth strategies',
    description: 'By fostering strong relationships with customers through excellent customer service, businesses can cultivate a loyal customer base that fuels durable growth for the long term.',
    href: '/blog/the-crucial-role-of-customer-retention-in-growth-strategies',
    image: image('webflow-blog-9.jpg'),
    alt: 'The crucial role of customer retention in growth strategies',
    eyebrow: 'Management',
    date: 'February 1, 2024'
  },
  {
    title: 'Cultivate a positive workplace culture for business success',
    description: 'A positive workplace culture is a key driver of business success. Learn how to foster an environment that attracts talent, boosts productivity, and sustains long-term growth.',
    href: '/blog/cultivate-a-positive-workplace-culture-for-business-success',
    image: image('webflow-blog-8.jpg'),
    alt: 'Cultivate a positive workplace culture for business success',
    eyebrow: 'Business',
    date: 'February 1, 2024'
  },
  {
    title: 'Why customer retention is the ultimate growth strategy?',
    description: 'Customer retention is the basis of sustainable growth for any business. By prioritizing the cultivation of lasting relationships with customers, companies can secure reliable revenue.',
    href: '/blog/why-customer-retention-is-the-ultimate-growth-strategy',
    image: image('webflow-blog-6.jpg'),
    alt: 'Why customer retention is the ultimate growth strategy?',
    eyebrow: 'Management',
    date: 'February 1, 2024'
  },
  {
    title: 'Transforming information into business gold with data magic',
    description: 'Data magic is the art of transforming raw information into actionable insights. Discover how to unlock the full potential of your data to create extraordinary business value.',
    href: '/blog/transforming-information-into-business-gold-with-data-magic',
    image: image('webflow-blog-5.jpg'),
    alt: 'Transforming information into business gold with data magic',
    eyebrow: 'Analytics',
    date: 'February 1, 2024'
  },
  {
    title: 'Pioneering data revolution for business growth with analytics',
    description: 'Lead the data revolution in your industry. This article explores how pioneering analytics strategies can unlock new growth opportunities and give your business a competitive edge.',
    href: '/blog/pioneering-data-revolution-for-business-growth-with-analytics',
    image: image('webflow-blog-3.jpg'),
    alt: 'Pioneering data revolution for business growth with analytics',
    eyebrow: 'Business',
    date: 'February 1, 2024'
  },
  {
    title: 'Achieve business mastery with data-driven excellence',
    description: 'Data-driven excellence is the cornerstone of business mastery. Learn how to integrate analytics into every layer of your organization to achieve superior performance and results.',
    href: '/blog/achieve-business-mastery-with-data-driven-excellence',
    image: image('webflow-blog-2.jpg'),
    alt: 'Achieve business mastery with data-driven excellence',
    eyebrow: 'Business',
    date: 'February 1, 2024'
  }
];

export const monthlyPlans: PricingPlan[] = [
  {
    name: 'Intro',
    description: 'Ideal for early-stage teams testing a repeatable operating system.',
    price: '$19',
    interval: 'per month',
    badge: 'Save 20%',
    features: ['Task management', 'Real-time collaboration', 'Basic analytics', 'Mobile app access']
  },
  {
    name: 'Base',
    description: 'Best for growing teams that need more automation and shared visibility.',
    price: '$39',
    interval: 'per month',
    badge: 'Save 20%',
    features: ['Task management', 'Real-time collaboration', 'Workflow automation', 'Priority support']
  },
  {
    name: 'Popular',
    description: 'For scaling teams running multiple teams, funnels, and reporting workflows.',
    price: '$79',
    interval: 'per month',
    badge: 'Most popular',
    features: ['Advanced analytics', 'Workflow automation', 'Role permissions', 'Priority support'],
    featured: true
  },
  {
    name: 'Enterprise',
    description: 'For high-volume organizations with custom needs and dedicated onboarding.',
    price: '$109',
    interval: 'per month',
    features: ['Custom onboarding', 'Security review', 'Unlimited seats', 'Dedicated success manager']
  }
];

export const yearlyPlans: PricingPlan[] = [
  {
    name: 'Intro',
    description: 'Ideal for early-stage teams testing a repeatable operating system.',
    price: '$210',
    interval: 'per year',
    badge: 'Save 20%',
    features: ['Task management', 'Real-time collaboration', 'Basic analytics', 'Mobile app access']
  },
  {
    name: 'Base',
    description: 'Best for growing teams that need more automation and shared visibility.',
    price: '$450',
    interval: 'per year',
    badge: 'Save 20%',
    features: ['Task management', 'Real-time collaboration', 'Workflow automation', 'Priority support']
  },
  {
    name: 'Popular',
    description: 'For scaling teams running multiple teams, funnels, and reporting workflows.',
    price: '$920',
    interval: 'per year',
    badge: 'Most popular',
    features: ['Advanced analytics', 'Workflow automation', 'Role permissions', 'Priority support'],
    featured: true
  },
  {
    name: 'Enterprise',
    description: 'For high-volume organizations with custom needs and dedicated onboarding.',
    price: '$1270',
    interval: 'per year',
    features: ['Custom onboarding', 'Security review', 'Unlimited seats', 'Dedicated success manager']
  }
];

export const compareRows = [
  { feature: 'Task management', plans: ['check', 'check', 'check', 'check'] },
  { feature: 'Realtime collaboration', plans: ['check', 'check', 'check', 'check'] },
  { feature: 'Basic analytics', plans: ['check', 'check', 'check', 'check'] },
  { feature: 'Workflow automation', plans: ['x', 'check', 'check', 'check'] },
  { feature: 'Custom roles', plans: ['x', 'x', 'check', 'check'] },
  { feature: 'Dedicated success manager', plans: ['x', 'x', 'x', 'check'] }
];

// Background colors cycle: mint → yellow → redish (matches Webflow testimonials page)
export const testimonials: Testimonial[] = [
  {
    name: 'Grace Fisher',
    role: 'Digital Marketer, Codezap',
    heading: 'It was a great experience!',
    quote: 'It was a great experience. The platform feels enormous in capability but easy to move through day to day.',
    body: "Stepping into the realm of this platform is like entering a realm of unlimited possibilities. Its sheer magnitude of features, coupled with its user-friendly interface, creates an environment where innovation thrives. It's not just a tool; it's a canvas for our business aspirations, allowing us towards success.\n\nThis platform has made our business operations more agile and responsive. The real-time insights provided have empowered us to make data-driven decisions with confidence.",
    image: image('testimonial-image-four.jpg'),
    background: 'bg-surface-mint'
  },
  {
    name: 'Yannick Jolliet',
    role: 'Product Designer, Quotient',
    heading: 'I had a great experience with your platform!',
    quote: 'We became more agile and responsive almost immediately. The real-time insights made decision-making much easier.',
    body: "I can't imagine managing my business without this SAAS platform. It's user-friendly and has simplified complex processes, saving us time and resources.\n\nOur company's efficiency has skyrocketed since implementing this business management SAAS platform. It's like having a virtual assistant that keeps everything organized and running smoothly.",
    image: image('testimonial-image-one.jpg'),
    background: 'bg-surface-soft'
  },
  {
    name: 'Owen Steele',
    role: 'Project Manager, Nextpress',
    heading: 'I appreciate how much this has helped in these challenging times!',
    quote: 'It is like having a virtual assistant that keeps everything organized and running smoothly for the whole team.',
    body: "Incredible! This SAAS platform has transformed the way we operate. It's not just a tool; it's a strategic partner in our success.\n\nThis platform has made our business operations more agile and responsive. The real-time insights provided have empowered us to make data-driven decisions with confidence.",
    image: image('testimonial-image-three.jpg'),
    background: 'bg-surface-warm'
  },
  {
    name: 'Renee Wells',
    role: 'Head of Growth, Opencraft',
    quote: 'The rollout was quick, the interface is thoughtful, and the reporting has become a reliable weekly ritual.',
    image: image('testimonial-image-two.jpg'),
    background: 'bg-surface-mint'
  },
  {
    name: 'Ethan Chase',
    role: 'Operations Lead, Studioframe',
    quote: 'We replaced several disconnected tools and finally got a single workflow that everyone trusts.',
    image: image('testimonial-image-five.jpg'),
    background: 'bg-surface-soft'
  },
  {
    name: 'Lisa Green',
    role: 'Marketing Lead, Sparkside',
    quote: 'The balance between flexibility and clarity is what made our team stick with it after the first month.',
    image: image('testimonial-image-six.jpg'),
    background: 'bg-surface-warm'
  },
  {
    name: 'Nathan Taylor',
    role: 'Founder, Boldmetric',
    quote: 'Our team can ship faster without losing visibility. That has been a meaningful operational change for us.',
    image: image('testimonial-image-seven.jpg'),
    background: 'bg-surface-mint'
  },
  {
    name: 'Kevin Harris',
    role: 'Revenue Ops, Northfield',
    quote: 'The pricing felt fair, the setup was painless, and we saw immediate value in the collaboration layer.',
    image: image('testimonial-image-eight.jpg'),
    background: 'bg-surface-soft'
  }
];

export const faqs: FaqItem[] = [
  {
    question: 'How quickly can we get started with SaaSonic?',
    answer: 'Most teams can create their workspace, invite teammates, and start using the core workflows in a single afternoon.'
  },
  {
    question: 'Do you offer yearly billing and savings?',
    answer: 'Yes. Annual billing is available across all plans and includes a discounted rate compared to monthly pricing.'
  },
  {
    question: 'Can we integrate SaaSonic with our existing tools?',
    answer: 'The theme includes dedicated integration pages and cards, and the product narrative is built around linking your existing reporting and workflow stack.'
  },
  {
    question: 'Is the theme suitable for startups and larger SaaS teams?',
    answer: 'Yes. The content structure supports early-stage launches as well as more mature product companies that need richer pricing, proof, and support pages.'
  }
];

export const contactItems: ContactItem[] = [
  {
    icon: image('location.svg'),
    label: 'Address',
    values: [{ text: '4517 Washington Ave. Manchester, 39495' }]
  },
  {
    icon: image('phone.svg'),
    label: 'Phone',
    values: [
      { text: '(319) 555-0115', href: 'tel:+13195550115' },
      { text: '(319) 555-0212', href: 'tel:+13195550212' }
    ]
  },
  {
    icon: image('email.svg'),
    label: 'Email',
    values: [
      { text: 'info@saasonic.com', href: 'mailto:info@saasonic.com' },
      { text: 'saasonic@support.com', href: 'mailto:saasonic@support.com' }
    ]
  }
];

export const privacyBlocks = [
  {
    title: 'Information we collect',
    paragraphs: [
      'We collect information you provide directly, including contact details, billing data, and product usage preferences when you interact with our theme demos or support forms.',
      'We may also collect limited analytics information to understand how visitors navigate public-facing pages and improve the product experience.'
    ]
  },
  {
    title: 'How we use information',
    paragraphs: [
      'We use the collected information to provide support, improve the product, respond to inquiries, and communicate changes related to our service or marketplace theme.',
      'Your information is never sold, and access is limited to trusted systems and personnel involved in operating or improving the service.'
    ]
  },
  {
    title: 'Your rights',
    paragraphs: [
      'You may request access, correction, or deletion of your personal data by contacting our support team.',
      'Where required by law, we also provide clear options for consent management, communication preferences, and data export.'
    ]
  }
];

export const termsBlocks = [
  {
    title: 'Use of the theme',
    paragraphs: [
      'This theme is licensed for use in accordance with the marketplace terms under which it is purchased.',
      'You may customize the template for your own products and client work, but you may not redistribute it as a competing marketplace product.'
    ]
  },
  {
    title: 'Support and updates',
    paragraphs: [
      'Reasonable documentation, bug fixes, and compatibility updates may be provided as part of the product lifecycle.',
      'Custom implementation services, hosting, and third-party subscriptions are not included unless explicitly stated.'
    ]
  },
  {
    title: 'Limitation of liability',
    paragraphs: [
      'The product is provided as-is without warranties beyond those required by applicable law.',
      'We are not liable for indirect damages, lost revenue, or third-party failures related to services outside of this theme package.'
    ]
  }
];

export const serviceDetailFaqs: FaqItem[] = [
  {
    question: 'What is SaaS in the context of business management?',
    answer: 'SaaS refers to a software delivery model where applications are hosted by a third-party provider and made accessible to customers over the internet. In business management, SaaS solutions offer tools for various functions like project management, CRM, and HR management.'
  },
  {
    question: 'What factors should businesses consider when selecting a SaaS?',
    answer: 'Factors to consider include the specific needs of the organization, scalability, customization options, data security measures, reliability of the provider, and total cost of ownership over time.'
  },
  {
    question: 'What role does data analytics play in SaaS-based business management?',
    answer: 'SaaS platforms often include built-in analytics tools that provide insights into key performance metrics and trends. By leveraging data analytics, businesses can make informed decisions, optimize processes, and identify areas for improvement.'
  },
  {
    question: 'How can SaaS benefit business management processes?',
    answer: 'SaaS solutions offer scalability, flexibility, and cost-effectiveness compared to traditional software. They allow businesses to access powerful management tools without the need for significant upfront investment in hardware or software infrastructure.'
  },
  {
    question: 'How does SaaS impact business management agility?',
    answer: 'SaaS enables businesses to adapt quickly to changing needs and market conditions by providing easy access to updates and new features. This agility allows companies to stay competitive and respond promptly to evolving customer demands.'
  },
  {
    question: 'Can SaaS integrate with other softwares commonly used in businesses?',
    answer: 'Yes, many Business Management SaaS solutions offer integration options with other commonly used business software applications such as accounting software, email marketing platforms, e-commerce platforms, and productivity tools to streamline workflows and improve efficiency.'
  }
];

export const serviceDetails: ServiceDetailData[] = [
  {
    slug: 'keyword-research',
    title: 'Keyword research',
    description: 'Discovering the optimal keywords for your business is important for attracting the right audience.',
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
        description: 'Keyword metrics play a pivotal role in assessing the effectiveness of online content. By analyzing these metrics, digital marketers and creators gain valuable insights into the performance of specific keywords.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'Keyword research service',
    caption: 'Effective keyword research is essential for optimizing your online presence and attracting the right audience to your website or content. It can help you stay competitive in the digital landscape and reach your target audience effectively.'
  },
  {
    slug: 'digital-marketing',
    title: 'Digital marketing',
    description: 'Boost your online impact and drive conversions with our expertly crafted digital marketing solutions.',
    heading: 'Digital marketing is the backbone of modern business growth, customer acquisition, and brand awareness.',
    intro: 'It encompasses all online marketing efforts that leverage digital channels — social media, email, search engines, and websites — to connect with current and prospective customers. A well-executed digital marketing strategy builds brand credibility and drives sustainable growth. Here are the core pillars of digital marketing:',
    items: [
      {
        title: 'Social media strategy',
        description: 'Building a consistent and engaging presence across the social platforms where your audience spends time is fundamental to brand growth and community building.'
      },
      {
        title: 'Email marketing',
        description: 'Email remains one of the highest-ROI channels available. Targeted campaigns, automated sequences, and personalized messaging turn subscribers into loyal customers.'
      },
      {
        title: 'Content marketing',
        description: 'Creating and distributing valuable, relevant content builds trust, improves search rankings, and positions your brand as an authority in your industry.'
      },
      {
        title: 'Conversion rate optimization',
        description: 'Analyzing user behavior and systematically improving landing pages, calls-to-action, and user flows ensures more of your existing traffic converts into leads and customers.'
      },
      {
        title: 'Analytics & reporting',
        description: 'Data-driven decision making is at the heart of effective digital marketing. Regular reporting helps identify what works, what needs improvement, and where to focus budget.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'Digital marketing service',
    caption: 'A strong digital marketing strategy helps you reach the right audience at the right time, drive consistent traffic, and convert visitors into loyal customers who advocate for your brand.'
  },
  {
    slug: 'paid-advertising',
    title: 'Paid advertising',
    description: 'Increase your business visibility and reach your ideal audience with focused paid advertising services.',
    heading: 'Paid advertising accelerates your reach and delivers targeted, measurable results across every digital channel.',
    intro: 'It allows businesses to place ads directly in front of the right audience at the right moment, maximizing return on investment through precise targeting, compelling creative, and continuous optimization. Here are the key components of effective paid advertising:',
    items: [
      {
        title: 'Campaign strategy',
        description: 'Every successful paid campaign starts with a clear strategy — defining goals, selecting channels, identifying audiences, and aligning spend with business priorities.'
      },
      {
        title: 'Ad copywriting & creative',
        description: 'Compelling headlines, persuasive copy, and visually engaging creative are what stop the scroll and convert impressions into clicks and customers.'
      },
      {
        title: 'Audience targeting',
        description: 'Precise targeting using demographics, interests, behaviors, and retargeting ensures your budget is spent reaching people most likely to convert.'
      },
      {
        title: 'Budget management',
        description: 'Smart budget allocation across campaigns and channels, combined with ongoing bid optimization, ensures you get maximum results for every dollar spent.'
      },
      {
        title: 'Performance tracking',
        description: 'Continuous monitoring of impressions, clicks, conversions, and cost-per-acquisition provides the insights needed to optimize campaigns and scale what works.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'Paid advertising service',
    caption: 'Effective paid advertising puts your message directly in front of potential customers, shortening the path from awareness to purchase and driving measurable, scalable business growth.'
  },
  {
    slug: 'app-development',
    title: 'App development',
    description: 'Transform your concepts into reality and elevate your digital presence with our app development expertise.',
    heading: 'App development transforms your business vision into powerful digital products that engage, retain, and delight users.',
    intro: 'Building a successful app requires a structured process that balances user needs, technical requirements, and business goals. From ideation through to launch and ongoing maintenance, every phase shapes the quality and impact of the final product. Here are the key stages of app development:',
    items: [
      {
        title: 'UX research & planning',
        description: 'Understanding your users through research, interviews, and journey mapping ensures the app is built around real needs — not assumptions — from the very beginning.'
      },
      {
        title: 'Technical architecture',
        description: 'Choosing the right tech stack, database design, and system architecture at the start prevents costly rework and ensures the app can scale with your business.'
      },
      {
        title: 'Agile development',
        description: 'Iterative development with regular sprints and reviews keeps the project on track, allows for feedback-driven adjustments, and delivers working software incrementally.'
      },
      {
        title: 'Quality assurance',
        description: 'Rigorous testing across devices, operating systems, and user scenarios catches bugs early, ensures performance, and protects the user experience before launch.'
      },
      {
        title: 'Launch & ongoing maintenance',
        description: 'A successful launch is just the beginning. Ongoing monitoring, updates, and feature development keep the app competitive and aligned with evolving user needs.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'App development service',
    caption: 'A well-built app becomes a core part of your product ecosystem, driving user engagement, reducing friction in key workflows, and unlocking new revenue streams for your business.'
  },
  {
    slug: 'web-development',
    title: 'Web development',
    description: 'Take advantage of our expert web development service to maximize the potential of your online presence.',
    heading: 'Web development creates high-performance, scalable websites that establish your brand and drive measurable business results.',
    intro: 'A modern website is far more than a digital brochure — it is a strategic asset that shapes how customers perceive your brand, guides them through your offer, and drives conversions at every stage of the funnel. Here are the key elements of professional web development:',
    items: [
      {
        title: 'Strategy & discovery',
        description: 'Defining goals, audience personas, information architecture, and success metrics before a single line of code is written sets the foundation for a website that truly performs.'
      },
      {
        title: 'Design system',
        description: 'A cohesive design system — with consistent typography, color, spacing, and components — creates a professional visual identity that builds trust and reinforces brand recognition.'
      },
      {
        title: 'Frontend development',
        description: 'Clean, semantic HTML, performant CSS, and accessible JavaScript bring the design to life, ensuring fast load times and a smooth experience across all devices and browsers.'
      },
      {
        title: 'Backend & infrastructure',
        description: 'Robust server-side logic, database design, API integrations, and secure hosting infrastructure provide the foundation that keeps the website reliable, secure, and scalable.'
      },
      {
        title: 'SEO & performance',
        description: 'Technical SEO — including structured data, page speed optimization, and core web vitals — ensures your website ranks well and delivers a fast experience that retains visitors.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'Web development service',
    caption: 'A professionally developed website gives your brand credibility, delivers a fast and reliable experience, and becomes the central hub for all your digital marketing and growth activity.'
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX design',
    description: 'Count on us to translate your vision into an engaging reality that deeply connects with your audience.',
    heading: 'UI/UX design creates intuitive, engaging experiences that deeply connect with your audience and drive product success.',
    intro: 'Great design is the bridge between your product and your users. It ensures every interaction feels natural, every screen communicates clearly, and every journey leads toward a meaningful outcome. Here are the core pillars of great UI/UX design:',
    items: [
      {
        title: 'User research',
        description: 'In-depth research through interviews, surveys, and usability studies uncovers what users actually need — reducing guesswork and ensuring design decisions are grounded in evidence.'
      },
      {
        title: 'Information architecture',
        description: 'Organizing content and navigation in a way that matches how users think reduces friction, improves findability, and makes complex products feel simple and approachable.'
      },
      {
        title: 'Wireframing & prototyping',
        description: 'Low and high-fidelity prototypes allow ideas to be tested and validated with real users before development begins, saving time, budget, and rework downstream.'
      },
      {
        title: 'Visual design',
        description: 'Pixel-perfect UI design that balances aesthetics with function — using typography, color, spacing, and motion — creates interfaces that are both beautiful and effortless to use.'
      },
      {
        title: 'Usability testing',
        description: 'Continuous testing with real users throughout the design process surfaces usability issues early, validates design decisions, and ensures the final product meets user expectations.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'UI/UX design service',
    caption: 'Investing in UI/UX design reduces development waste, increases user retention, and creates products that users genuinely love — making design a direct driver of business value and growth.'
  }
];

export const featureDetails: FeatureDetailData[] = [
  {
    slug: 'realtime-analytics',
    title: 'Realtime analytics',
    description: 'Stop analyzing endless amounts of stats and log data. Save hours of work and get deep intelligence with only a few clicks.',
    heading: 'Realtime analytics delivers instant visibility into your product and user behavior without the wait.',
    intro: 'Modern businesses cannot afford to make decisions on stale data. Realtime analytics gives your team a continuous live view of what is happening across your product, so you can act on insights the moment they matter. Here are the core capabilities of our realtime analytics feature:',
    items: [
      {
        title: 'Live dashboard updates',
        description: 'Every metric on your dashboard refreshes continuously, so your team always sees the most current picture of user activity, conversions, and product performance without manual refreshing.'
      },
      {
        title: 'Event-level tracking',
        description: 'Capture every user interaction — clicks, form submissions, page views, and custom events — and stream them into your analytics pipeline instantly for granular behavioral insights.'
      },
      {
        title: 'Instant alerts & anomaly detection',
        description: 'Automated thresholds and anomaly detection notify your team the moment a metric spikes or drops, enabling rapid response to issues before they impact revenue or user experience.'
      },
      {
        title: 'Segmented live views',
        description: 'Filter live data by user segment, geography, device, or acquisition channel to understand exactly which audiences are driving activity and where to focus optimization efforts.'
      },
      {
        title: 'Historical comparison',
        description: 'Compare todays realtime numbers against historical baselines to quickly distinguish normal fluctuations from genuine opportunities or emerging problems worth acting on.'
      }
    ],
    image: image('feature-details-image-three.jpg'),
    imageAlt: 'Realtime analytics feature',
    caption: 'With realtime analytics, your team stops guessing and starts reacting — turning a continuous stream of live data into a competitive advantage that drives faster decisions and better outcomes.'
  },
  {
    slug: 'all-time-contact',
    title: 'All-time contact',
    description: 'Enhance your customer experience with smart, personalized messages tailored to the needs of every user segment.',
    heading: 'All-time contact keeps your team connected to every customer at every stage of their journey.',
    intro: 'Building lasting customer relationships requires consistent, relevant communication delivered at exactly the right moment. All-time contact gives you the tools to reach every segment of your audience with the right message, through the right channel, without manual effort. Here are the key capabilities:',
    items: [
      {
        title: 'Omnichannel messaging',
        description: 'Reach customers through email, in-app notifications, SMS, and push messages from a single unified platform, ensuring no touchpoint in the customer journey goes unmissed.'
      },
      {
        title: 'Smart audience segmentation',
        description: 'Automatically group users based on behavior, lifecycle stage, plan type, or custom attributes, so every message reaches the exact audience it was designed for.'
      },
      {
        title: 'Trigger-based automation',
        description: 'Send messages automatically when users take specific actions — or fail to — using event triggers that keep communication timely and relevant without requiring manual intervention.'
      },
      {
        title: 'Personalization at scale',
        description: 'Dynamically insert user-specific data, product usage details, and contextual content into every message, making each communication feel individually crafted even at high volume.'
      },
      {
        title: 'Engagement analytics',
        description: 'Track open rates, click-through rates, reply rates, and downstream conversions for every campaign to continuously improve messaging effectiveness and customer engagement.'
      }
    ],
    image: image('feature-details-image-three.jpg'),
    imageAlt: 'All-time contact feature',
    caption: 'All-time contact transforms one-off messages into an ongoing conversation — keeping customers informed, engaged, and connected to your product throughout every phase of their lifecycle.'
  },
  {
    slug: 'automated-reports',
    title: 'Automated reports',
    description: 'Automated reports make analysis easier, save time, reduce errors, and keep stakeholders aligned with confident decisions.',
    heading: 'Automated reports eliminate manual work and keep every stakeholder informed without lifting a finger.',
    intro: 'Manually compiling reports consumes hours that your team should be spending on analysis and action. Automated reports pull data from across your product, format it consistently, and deliver it to the right people on the right schedule — eliminating the spreadsheet grind and reducing the risk of human error. Here are the core capabilities:',
    items: [
      {
        title: 'Scheduled report delivery',
        description: 'Configure daily, weekly, or monthly reports to be generated and delivered automatically to any stakeholder, ensuring everyone stays aligned without a single manual export.'
      },
      {
        title: 'Custom report templates',
        description: 'Build reusable report templates that pull the exact metrics your team tracks, with your branding and preferred layout, so every report looks polished and consistent.'
      },
      {
        title: 'Multi-source data aggregation',
        description: 'Combine data from multiple product areas, integrations, and external sources into a single unified report, eliminating the need to reconcile numbers from separate dashboards.'
      },
      {
        title: 'Role-based report access',
        description: 'Control which stakeholders receive which reports based on their role, so executives get high-level summaries while operational teams receive the granular detail they need to act.'
      },
      {
        title: 'Audit trail & version history',
        description: 'Every generated report is automatically archived with a timestamp and version history, giving you a reliable audit trail for compliance, review cycles, and retrospective analysis.'
      }
    ],
    image: image('feature-details-image-three.jpg'),
    imageAlt: 'Automated reports feature',
    caption: 'Automated reports free your team from repetitive data work, reduce the risk of manual errors, and ensure every decision-maker always has accurate, up-to-date information when they need it.'
  }
];

