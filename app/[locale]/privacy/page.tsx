import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for ShortListed.World',
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <article className="section-padding">
      <div className="container-wide max-w-3xl">
        <h1 className="mb-8">Privacy Policy</h1>

        <div className="prose prose-gray max-w-none space-y-8">
          <p className="text-lg text-text-secondary">
            Last updated: January 2025
          </p>

          <section>
            <h2>Overview</h2>
            <p className="text-text-secondary">
              ShortListed.World (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) respects your privacy. This Privacy
              Policy explains how we collect, use, and protect your information when you
              use our website.
            </p>
          </section>

          <section>
            <h2>Information We Collect</h2>
            <h3>Information You Provide</h3>
            <p className="text-text-secondary">
              We may collect information you voluntarily provide, such as:
            </p>
            <ul className="text-text-secondary">
              <li>Contact information if you reach out to us</li>
              <li>Feedback or suggestions you submit</li>
            </ul>

            <h3>Automatically Collected Information</h3>
            <p className="text-text-secondary">
              When you visit our website, we may automatically collect:
            </p>
            <ul className="text-text-secondary">
              <li>Device and browser information</li>
              <li>IP address (anonymized where possible)</li>
              <li>Pages visited and time spent</li>
              <li>Referring website</li>
            </ul>
          </section>

          <section>
            <h2>How We Use Your Information</h2>
            <p className="text-text-secondary">We use collected information to:</p>
            <ul className="text-text-secondary">
              <li>Improve our website and content</li>
              <li>Understand how visitors use our site</li>
              <li>Respond to inquiries</li>
              <li>Ensure website security</li>
            </ul>
          </section>

          <section>
            <h2>Cookies and Analytics</h2>
            <p className="text-text-secondary">
              We may use cookies and similar technologies to enhance your experience.
              We prioritize privacy-focused analytics solutions that minimize data collection.
            </p>
            <p className="text-text-secondary">
              You can control cookies through your browser settings. Disabling cookies may
              affect some website functionality.
            </p>
          </section>

          <section>
            <h2>Third-Party Services</h2>
            <p className="text-text-secondary">
              Our website may contain links to external sites. We are not responsible for
              the privacy practices of these sites. We encourage you to review their privacy
              policies.
            </p>
          </section>

          <section>
            <h2>Data Security</h2>
            <p className="text-text-secondary">
              We implement reasonable security measures to protect your information.
              However, no method of transmission over the internet is 100% secure.
            </p>
          </section>

          <section>
            <h2>Your Rights</h2>
            <p className="text-text-secondary">
              Depending on your location, you may have rights to:
            </p>
            <ul className="text-text-secondary">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Opt out of certain data processing</li>
            </ul>
          </section>

          <section>
            <h2>Changes to This Policy</h2>
            <p className="text-text-secondary">
              We may update this Privacy Policy from time to time. Changes will be posted
              on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2>Contact Us</h2>
            <p className="text-text-secondary">
              If you have questions about this Privacy Policy, please contact us at
              privacy@shortlisted.world
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
