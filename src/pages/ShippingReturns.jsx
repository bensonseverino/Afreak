import LegalPage from '../components/legal/LegalPage';

const sections = [
  {
    id: 'shipping',
    title: 'Shipping',
    blocks: [
      { type: 'paragraph', text: 'Orders are processed before dispatch. Standard and express delivery options, along with their prices, are shown at checkout and charged in KES.' },
      { type: 'list', items: ['Free standard delivery is available on qualifying orders — the current threshold is shown in the announcement bar and on the shipping banner.', 'You will receive a confirmation email with tracking details once your order has shipped.', 'Delivery times vary by destination and are estimates, not guarantees.'] },
    ],
  },
  {
    id: 'returns',
    title: 'Returns & exchanges',
    blocks: [
      { type: 'paragraph', text: 'We want you to love what you wear. Unworn, unwashed items in original condition may be returned within the window stated in your order confirmation.' },
      { type: 'list', items: ['Custom-printed items can only be returned if faulty or damaged.', 'To start a return, contact [Support](/contact) with your order number.', 'Refunds are issued to the original payment method once the return has been inspected.'] },
    ],
  },
];

export default function ShippingReturns() {
  return (
    <LegalPage
      title="Shipping & Returns"
      documentTitle="Shipping & Returns | Afreak"
      description="Delivery options, shipping costs and how to return or exchange your Afreak order."
      tocLabel="Shipping and returns sections"
      sections={sections}
    />
  );
}
