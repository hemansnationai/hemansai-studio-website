import { LegalPage } from '@/components/site/legal-page';
import { page } from '@/lib/seo';

export const metadata = page('/support', 'Support, HemansAI', 'How to get help from the HemansAI support team.');

const parts = [
  { id: 'self-service-resources', title: '1. Self-Service Resources' },
  { id: 'contacting-support', title: '2. Contacting Support' },
  { id: 'support-hours', title: '3. Support Hours' },
  { id: 'support-for-different-needs', title: '4. Support for Different Needs' },
  { id: 'feedback-and-suggestions', title: '5. Feedback and Suggestions' },
  { id: 'commitment-to-excellence', title: '6. Commitment to Excellence' },
  { id: 'contact-information', title: '7. Contact Information' },
];

export default function Page() {
  return (
    <LegalPage title="Support" glyph="support" parts={parts}>
        <p>
          <strong>Last Updated: April 19, 2025</strong>
        </p>
        <p>
          Welcome to the Support Page for <strong>HemansAI</strong> and our Software as a Service (SaaS) platform,{" "}
          <strong>MasterDexter</strong>, accessible at{" "}
          <a href="https://www.masterdexter.io/ai-engineer-hq">
            https://www.masterdexter.io/ai-engineer-hq
          </a>
          . At <strong>HemansAI</strong>, a company incorporated under the laws of India with its registered office at 2nd Floor, 170, Sector D, Scheme 71, Indore, Madhya Pradesh 452009, India, we are committed to providing exceptional customer support to ensure you get the most out of <strong>MasterDexter</strong> and our related services. This page outlines the resources and contact options available to assist you with technical issues, account management, billing inquiries, or general questions.
        </p>

        <h2 id="self-service-resources">1. Self-Service Resources</h2>
        <p>
          We offer a variety of self-service resources to help you troubleshoot issues, learn how to use <strong>MasterDexter</strong>, and maximize your experience. These resources are available 24/7 and include:
        </p>
        <ul>
          <li>
            <strong>Help Center</strong>: Visit our{" "}
            <a href="https://www.masterdexter.io/ai-engineer-hq">
              Help Center
            </a>{" "}
            for FAQs, troubleshooting guides, and answers to common questions about <strong>MasterDexter</strong>.
          </li>
          <li>
            <strong>User Manuals</strong>: Access detailed documentation on how to use <strong>MasterDexter</strong>’s features, available in the Help Center or within your account dashboard.
          </li>
          <li>
            <strong>Tutorials and Guides</strong>: Explore step-by-step video and written tutorials to master specific tasks, such as setting up projects or integrating with third-party tools.
          </li>
          <li>
            <strong>Community Forum</strong>: Join our{" "}
            <a href="https://www.masterdexter.io/ai-engineer-hq">
              MasterDexter Community
            </a>{" "}
            to connect with other users, share tips, and find solutions.
          </li>
          <li>
            <strong>Software Updates</strong>: Stay informed about the latest bug fixes, feature enhancements, and updates via our{" "}
            <a href="https://www.masterdexter.io/ai-engineer-hq">
              Changelog
            </a>{" "}
            or in-app notifications.
          </li>
        </ul>
        <p>
          We recommend checking these resources before contacting our support team, as many common issues can be resolved quickly through self-service.
        </p>

        <h2 id="contacting-support">2. Contacting Support</h2>
        <p>
          If you cannot find the answers you need in our self-service resources, our dedicated support team is here to assist you. You can reach us through the following channels:
        </p>
        <ul>
          <li>
            <strong>Email</strong>:{" "}
            <a href="mailto:support@hemansai.com">
              contact@hemansai.com
            </a>{" "}
            (preferred for non-urgent inquiries, with a response within 24–48 hours).
          </li>
          <li>
            <strong>Phone</strong>: +91 9074919189 (available Monday through Friday, 9:00 AM to 6:00 PM IST, except on Indian public holidays).
          </li>
          <li>
            <strong>In-App Support</strong>: Submit a support ticket directly from your <strong>MasterDexter</strong> account dashboard for faster resolution.
          </li>
        </ul>
        <p>
          When contacting us, please provide your account details (e.g., registered email or order number) and a clear description of your issue to help us assist you efficiently. For billing or payment-related inquiries, you may also contact Razorpay, our payment processor, at{" "}
          <a href="mailto:support@razorpay.com">
            support@razorpay.com
          </a>
          .
        </p>

        <h2 id="support-hours">3. Support Hours</h2>
        <p>
          Our support team is available Monday through Friday, 9:00 AM to 6:00 PM IST, excluding Indian public holidays. For urgent issues outside these hours, please submit a ticket via email or in-app support, and we will respond as soon as possible during the next business day.
        </p>

        <h2 id="support-for-different-needs">4. Support for Different Needs</h2>
        <p>
          We provide tailored support for various aspects of <strong>MasterDexter</strong> and related services, including:
        </p>
        <ul>
          <li>
            <strong>Technical Support</strong>: Assistance with login issues, feature functionality, integrations, or performance problems.
          </li>
          <li>
            <strong>Billing Support</strong>: Help with subscription plans, payment issues, cancellations, or refunds, as outlined in our{" "}
            <a href="https://www.hemansai.com/cancellation-and-refund-policy">
              Cancellation & Refund Policy
            </a>
            .
          </li>
          <li>
            <strong>Account Management</strong>: Support for updating account details, managing users, or resolving security concerns.
          </li>
          <li>
            <strong>Training and Onboarding</strong>: Guidance on getting started with <strong>MasterDexter</strong> or accessing advanced features through tutorials or personalized sessions (if applicable).
          </li>
        </ul>

        <h2 id="feedback-and-suggestions">5. Feedback and Suggestions</h2>
        <p>
          We value your input and are always looking to improve <strong>MasterDexter</strong> and our support services. If you have feedback, suggestions, or ideas, please share them with us at{" "}
          <a href="mailto:feedback@hemansai.com">
            contact@hemansai.com
          </a>{" "}
          or through our Community Forum.
        </p>

        <h2 id="commitment-to-excellence">6. Commitment to Excellence</h2>
        <p>
          At <strong>HemansAI</strong>, we are dedicated to delivering a seamless and productive experience with <strong>MasterDexter</strong>. Our support team is here to ensure you can focus on achieving your goals with our platform. Thank you for choosing <strong>HemansAI</strong>. We look forward to assisting you!
        </p>

        <h2 id="contact-information">7. Contact Information</h2>
        <p>
          For all support inquiries, please reach out to:
        </p>
        <ul>
          <li>
            <strong>Email</strong>:{" "}
            <a href="mailto:support@hemansai.com">
              contact@hemansai.com
            </a>
          </li>
          <li>
            <strong>Phone</strong>: +91 9074919189 (Monday–Friday, 9:00 AM–6:00 PM IST)
          </li>
          <li>
            <strong>Address</strong>: HemansAI, 2nd Floor, 170, Sector D, Scheme 71, Indore, Madhya Pradesh 452009, India
          </li>
        </ul>
    </LegalPage>
  );
}
