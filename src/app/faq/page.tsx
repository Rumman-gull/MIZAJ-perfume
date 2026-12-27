import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Mizaj Perfume",
  description: "Answers to common questions about exploring Mizaj fragrances and this demonstration shop."
};

const questions = [
  ["How do I choose a fragrance?", "Explore the fragrance families or use the Discover finder to compare your preferences with the sample Mizaj catalog. If possible, try a fragrance on skin before deciding."],
  ["What do top, heart, and base notes mean?", "They describe the changing impression of a fragrance: the opening, its central character, and the deeper notes that remain."],
  ["Are the product photos exact packaging?", "No. Product and editorial photos are conceptual fragrance imagery supplied for visual direction; they may show packaging that differs from a final Mizaj product."],
  ["Can I place a real order here?", "No. This is a frontend demonstration. Checkout does not send an order or process payment, and contact and newsletter forms are not connected to a service."],
  ["Where is Mizaj Perfume based?", "The current brand information lists Lahore, Pakistan. No street address or verified customer-service contact details are configured."]
];

export default function FAQPage() {
  return (
    <main className="page-shell faq-page">
      <p className="story-kicker">CUSTOMER CARE</p>
      <h1>Questions<br />answered.</h1>
      <p>Helpful notes about choosing a fragrance and using this demonstration storefront.</p>
      <div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </main>
  );
}
