import { serviceDetailFaqs, testimonials } from './site';
import { image } from '../lib/images';

export const serviceDetailPageData = {
  hero: {
    eyebrow: 'Service detail',
    title: 'Keyword research',
    description: 'Discovering the optimal keywords for your business is important for attracting the right audience'
  },

  serviceDetail: {
    activeTitle: 'Keyword research',
    heading:
      'Keyword research is a critical component of search engine optimization (SEO) & content marketing.',
    intro:
      'It involves identifying and analyzing the words and phrases that people use when searching for information, products, or services online. The goal of keyword research is to understand the language and topics that are relevant to your target audience and to optimize your online content to match those keywords. Here are some key details about keyword research:',
    items: [
      {
        title: 'Keyword types',
        description:
          'As the digital landscape continues to evolve, staying attuned to emerging keyword trends becomes imperative for maintaining relevance and engagement.'
      },
      {
        title: 'Why keyword research matters',
        description:
          'Keyword research is a pivotal aspect of any successful online presence. It serves as the foundation for creating content that resonates with the target audience and attracts organic traffic.'
      },
      {
        title: 'Tools for keyword research',
        description:
          'Several tools can aid in this process. One popular choice is Google Keyword Planner, which provides insights into search volumes, competition, and suggested keywords. SEMrush is another powerful tool that offers a comprehensive analysis of keywords, and even helps identify new opportunities.'
      },
      {
        title: 'Steps in keyword research',
        description:
          'The initial step is to brainstorm and generate a list of potential keywords related to your business or content. Subsequently, you can utilize various tools, such as Google Keyword Planner or other third-party options, to analyze the search volume and competition for each keyword.'
      },
      {
        title: 'Keyword metrics',
        description:
          'Keyword metrics play a pivotal role in assessing the effectiveness of online content. By analyzing these metrics, digital marketers and creators can gain valuable insights into the performance of specific keywords.'
      }
    ],
    image: image('service-image-one.jpg'),
    imageAlt: 'Keyword research service detail',
    caption:
      'Effective keyword research is essential for optimizing your online presence and attracting the right audience to your website or content. It can help you stay competitive in the digital landscape and reach your target audience effectively.'
  },

  faqSection: {
    intro: { title: 'Frequently asked questions' },
    items: serviceDetailFaqs,
    twoColumn: true
  },

  testimonialsSection: {
    intro: { title: 'What our clients say' },
    items: testimonials.slice(0, 2),
    slider: true
  }
};
