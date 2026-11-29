import LegalPage from '../components/legal/LegalPage';

const sections = [
  {
    id: 'orders',
    title: 'Orders & payment',
    blocks: [
      { type: 'paragraph', text: 'You can check the status of an order any time from **Orders** in your account. Order confirmations are sent to the email address you used at checkout.' },
      { type: 'list', items: ['How do I track my order? Sign in and open Orders to see tracking and delivery updates.', 'Can I change an order after placing it? Changes are possible before production starts — contact Support as soon as you can.', 'Which payments do you accept? Card payments and the options shown at checkout. Prices are displayed in KES.'] },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping',
    blocks: [
      { type: 'paragraph', text: 'We ship worldwide. Delivery costs and timeframes are calculated at checkout; see our [Shipping & Returns](/shipping-returns) page for the full details.' },
    ],
  },
  {
    id: 'returns',
    title: 'Returns & exchanges',
    blocks: [
      { type: 'paragraph', text: 'Custom-printed pieces are made for you. If something is not right, reach out through [Support](/contact) with your order number and we will help with a return or exchange where eligible.' },
    ],
  },
  {
    id: 'products',
    title: 'Products & custom printing',
    blocks: [
      { type: 'paragraph', text: 'Every product page lists available colours, sizes and print options. Custom artwork is uploaded on the product page before you add the item to your bag.' },
    ],
  },
];

export default function Faq() {
  return (
    <LegalPage
      title="FAQ"
      documentTitle="FAQ | Afreak"
      description="Answers to common questions about Afreak orders, shipping, returns and custom printing."
      tocLabel="FAQ sections"
      sections={sections}
    />
  );
}
