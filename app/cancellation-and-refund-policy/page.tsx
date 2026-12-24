import { LegalPage } from '@/components/site/legal-page';
import { page } from '@/lib/seo';

export const metadata = page('/cancellation-and-refund-policy', 'Cancellation & Refund Policy, HemansAI', 'How to cancel a MasterDexter subscription and ask for a refund.');

const parts = [
  { id: 'scope-of-this-policy', title: '1. Scope of This Policy' },
  { id: 'cancellation-policy', title: '2. Cancellation Policy' },
  { id: 'refund-policy', title: '3. Refund Policy' },
  { id: 'non-refundable-circumstances', title: '4. Non-Refundable Circumstances' },
  { id: 'chargebacks-and-disputes', title: '5. Chargebacks and Disputes' },
  { id: 'changes-to-this-policy', title: '6. Changes to This Policy' },
  { id: 'contact-us', title: '7. Contact Us' },
];

export default function Page() {
  return (
    <LegalPage title="Cancellation & Refund Policy" glyph="cancellation" parts={parts}>
        <p>
          <strong>Last Updated: April 19, 2025</strong>
        </p>
        <p>
          Welcome to <strong>HemansAI</strong> and thank you for using our Software as a Service (SaaS) platform,{" "}
          <strong>MasterDexter</strong>, accessible at{" "}
          <a href="https://www.masterdexter.io/ai-engineer-hq">
            https://www.masterdexter.io/ai-engineer-hq
          </a>
          , and our website hosted at{" "}
          <a href="https://hemansai.com">
            hemansai.com
          </a>{" "}
          (collectively, “Services”). This Cancellation & Refund Policy outlines the procedures for canceling your subscription to <strong>MasterDexter</strong> and requesting refunds for payments made to <strong>HemansAI</strong>, a company incorporated under the laws of India, with its registered office at 2nd Floor, 170, Sector D, Scheme 71, Indore, Madhya Pradesh 452009, India. By using our Services, you agree to this policy.
        </p>

        <h2 id="scope-of-this-policy">1. Scope of This Policy</h2>
        <p>
          This policy applies to all subscription plans, services, and related offerings provided by <strong>HemansAI</strong> through <strong>MasterDexter</strong>, including monthly and annual subscriptions, as well as ancillary services such as implementation, customization, or training. Payments for our Services are processed securely by Razorpay, a third-party payment gateway, in accordance with its policies, available at{" "}
          <a href="https://razorpay.com/terms/">
            https://razorpay.com/terms/
          </a>
          .
        </p>

        <h2 id="cancellation-policy">2. Cancellation Policy</h2>
        <p>
          You may cancel your <strong>MasterDexter</strong> subscription at any time. To cancel, please contact our customer support team at{" "}
          <a href="mailto:contact@hemansai.com">
            contact@hemansai.com
          </a>{" "}
          or use the cancellation option in your <strong>MasterDexter</strong> account settings, if available. Upon cancellation:
        </p>
        <ul>
          <li>Your subscription will be terminated immediately or at the end of the current billing cycle, depending on your plan.</li>
          <li>You will not be charged for future billing cycles.</li>
          <li>Access to paid features of <strong>MasterDexter</strong> will cease at the end of the paid period, unless otherwise specified.</li>
        </ul>
        <p>
          For annual subscriptions, cancellation after the initial 30 days will take effect at the end of the annual billing cycle, unless a refund is approved under Section 3.
        </p>

        <h2 id="refund-policy">3. Refund Policy</h2>
        <p>
          <strong>HemansAI</strong> strives to ensure your satisfaction with <strong>MasterDexter</strong>. If you are not satisfied, you may request a refund under the following conditions:
        </p>
        <ul>
          <li>
            <strong>Monthly Subscriptions</strong>: You may request a refund within 7 days of your initial purchase or renewal. Refunds are not available after this 7-day period.
          </li>
          <li>
            <strong>Annual Subscriptions</strong>: You may request a pro-rata refund for the unused portion of your subscription within 14 days of purchase or renewal. After 14 days, no refunds will be issued for annual subscriptions, but you may cancel to prevent future charges.
          </li>
          <li>
            <strong>Ancillary Services</strong>: Refunds for services such as implementation, customization, or training are evaluated on a case-by-case basis and may depend on the stage of service delivery.
          </li>
          <li>
            <strong>Downgrades</strong>: If you downgrade from a higher to a lower subscription plan, refunds for the unused portion of the higher plan are evaluated on a case-by-case basis.
          </li>
        </ul>
        <p>
          To request a refund, contact our customer support team at{" "}
          <a href="mailto:contact@hemansai.com">
            contact@hemansai.com
          </a>{" "}
          with your order number, subscription details, and a brief explanation of your request. We will review your request and notify you of the outcome within 7 business days. Approved refunds will be processed via Razorpay to the original payment method within 10 business days, subject to Razorpay’s processing timelines.
        </p>

        <h2 id="non-refundable-circumstances">4. Non-Refundable Circumstances</h2>
        <p>
          Refunds will not be issued in the following cases:
        </p>
        <ul>
          <li>
            <strong>Non-Payment</strong>: If your subscription is suspended or terminated due to non-payment, no refunds will be provided for prior payments.
          </li>
          <li>
            <strong>Violation of Terms</strong>: If your access to <strong>MasterDexter</strong> is terminated due to a violation of our{" "}
            <a href="/terms-and-conditions">
              Terms and Conditions
            </a>
            , no refunds will be issued.
          </li>
          <li>
            <strong>Post-Refund Period</strong>: Requests made after the applicable refund period (7 days for monthly plans, 14 days for annual plans) will not be eligible.
          </li>
          <li>
            <strong>Free Trials</strong>: If you use a free trial of <strong>MasterDexter</strong>, no payments are made, and thus no refunds apply.
          </li>
        </ul>

        <h2 id="chargebacks-and-disputes">5. Chargebacks and Disputes</h2>
        <p>
          If you initiate a chargeback or dispute with your payment provider without first contacting <strong>HemansAI</strong>, we reserve the right to suspend or terminate your access to <strong>MasterDexter</strong>. We encourage you to resolve any issues directly with us at{" "}
          <a href="mailto:contact@hemansai.com">
            contact@hemansai.com
          </a>
          . Chargebacks may incur additional fees, which you agree to cover.
        </p>

        <h2 id="changes-to-this-policy">6. Changes to This Policy</h2>
        <p>
          <strong>HemansAI</strong> may update this Cancellation & Refund Policy to reflect changes in our Services, payment processes, or legal requirements. Updates will be effective immediately upon posting on our website or <strong>MasterDexter</strong> platform. We encourage you to review this policy periodically. Continued use of our Services after changes constitutes your acceptance of the updated policy.
        </p>

        <h2 id="contact-us">7. Contact Us</h2>
        <p>
          For questions, concerns, or requests related to this Cancellation & Refund Policy, please contact our customer support team:
        </p>
        <ul>
          <li>
            <strong>Email</strong>:{" "}
            <a href="mailto:contact@hemansai.com">
              contact@hemansai.com
            </a>
          </li>
          <li>
            <strong>Address</strong>: HemansAI, 2nd Floor, 170, Sector D, Scheme 71, Indore, Madhya Pradesh 452009, India
          </li>
        </ul>
        <p>
          For payment-related issues, you may also contact Razorpay at{" "}
          <a href="mailto:support@razorpay.com">
            support@razorpay.com
          </a>
          .
        </p>
        <p>
          We are committed to ensuring a positive experience with <strong>MasterDexter</strong> and appreciate your understanding of our Cancellation & Refund Policy.
        </p>
    </LegalPage>
  );
}
