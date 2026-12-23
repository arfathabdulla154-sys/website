export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: 'Are the prices shown on the website final?',
    answer:
      'Prices currently displayed during development are clearly labelled DEMO prices. Final selling prices, wholesale slabs, and applicable taxes must be confirmed by Shree Lakshmi Textiles & Cosmetics before live checkout.',
  },
  {
    question: 'Which product divisions do you offer?',
    answer:
      'We operate across Textile & Garments Trading (fabrics and ready-made apparel), Promotional Textile Printing Works, Fashion Accessories, and Cosmetics & Beauty Products.',
  },
  {
    question: 'How do I contact the store or request a bulk quote?',
    answer:
      'You can call us directly at +91 7736464652, email info@shreelakhsmitex.com, or submit an enquiry through our Contact page or Textile Printing quote form.',
  },
  {
    question: 'How will online payments work at launch?',
    answer:
      'The checkout is built for secure integration with Razorpay (using environment variables in test mode until the live merchant account is configured). Card details are never collected or stored on our website.',
  },
  {
    question: 'Can the business owner update products and prices easily?',
    answer:
      'Yes. The built-in Admin Dashboard allows adding, editing, and deleting products, updating prices, offer prices, stock levels, featured flags, and product photos without modifying code.',
  },
  {
    question: 'Where is your showroom located?',
    answer:
      'TC No. 55, Mariam Plaza, Ground Floor, Vrindavan Lane, Chalai, Thiruvananthapuram – 695036, Kerala, India.',
  },
];
