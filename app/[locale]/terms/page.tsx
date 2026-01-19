import { setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of service for ShortListed.World',
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <article className="section-padding">
      <div className="container-wide max-w-3xl">
        <h1 className="mb-8">Terms of Service</h1>

        <div className="prose prose-gray max-w-none space-y-8">
          <p className="text-lg text-text-secondary">
            Last updated: January 2025
          </p>

          <section>
            <h2>Acceptance of Terms</h2>
            <p className="text-text-secondary">
              By accessing and using ShortListed.World (&quot;the Website&quot;), you accept and agree
              to be bound by these Terms of Service. If you do not agree to these terms,
              please do not use the Website.
            </p>
          </section>

          <section>
            <h2>Description of Service</h2>
            <p className="text-text-secondary">
              ShortListed.World provides travel information, recommendations, and guides
              based on local knowledge. Our content is intended for informational purposes
              only and should not be considered as professional travel advice.
            </p>
          </section>

          <section>
            <h2>Disclaimer of Accuracy</h2>
            <p className="text-text-secondary">
              <strong>Important:</strong> All prices, times, and logistics information on this
              website are typical ranges based on local knowledge at the time of writing.
              They are not guarantees.
            </p>
            <ul className="text-text-secondary">
              <li>Prices may change due to inflation, seasonality, or other factors</li>
              <li>Transport schedules and availability may vary</li>
              <li>Business hours and operations may change without notice</li>
              <li>Conditions may differ from what is described</li>
            </ul>
            <p className="text-text-secondary">
              Always verify current information directly with service providers before
              making travel decisions.
            </p>
          </section>

          <section>
            <h2>User Responsibilities</h2>
            <p className="text-text-secondary">When using the Website, you agree to:</p>
            <ul className="text-text-secondary">
              <li>Use the information at your own risk and discretion</li>
              <li>Verify critical information before making decisions</li>
              <li>Respect local laws, customs, and communities when traveling</li>
              <li>Not use the Website for any unlawful purpose</li>
            </ul>
          </section>

          <section>
            <h2>Intellectual Property</h2>
            <p className="text-text-secondary">
              All content on the Website, including text, images, graphics, and design,
              is owned by ShortListed.World or its contributors and is protected by
              copyright laws. You may not reproduce, distribute, or create derivative
              works without explicit permission.
            </p>
          </section>

          <section>
            <h2>Third-Party Links</h2>
            <p className="text-text-secondary">
              The Website may contain links to third-party websites. These links are
              provided for convenience only. We do not endorse or assume responsibility
              for the content, privacy policies, or practices of any third-party sites.
            </p>
          </section>

          <section>
            <h2>Limitation of Liability</h2>
            <p className="text-text-secondary">
              To the fullest extent permitted by law, ShortListed.World and its contributors
              shall not be liable for any direct, indirect, incidental, consequential, or
              punitive damages arising from:
            </p>
            <ul className="text-text-secondary">
              <li>Your use of or inability to use the Website</li>
              <li>Any errors or inaccuracies in the content</li>
              <li>Any travel decisions made based on information from the Website</li>
              <li>Any loss, injury, or damage incurred during travel</li>
            </ul>
          </section>

          <section>
            <h2>Indemnification</h2>
            <p className="text-text-secondary">
              You agree to indemnify and hold harmless ShortListed.World, its contributors,
              and affiliates from any claims, damages, or expenses arising from your use
              of the Website or violation of these Terms.
            </p>
          </section>

          <section>
            <h2>Changes to Terms</h2>
            <p className="text-text-secondary">
              We reserve the right to modify these Terms at any time. Changes will be
              effective immediately upon posting on the Website. Your continued use of
              the Website after changes constitutes acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2>Governing Law</h2>
            <p className="text-text-secondary">
              These Terms shall be governed by and construed in accordance with applicable
              laws. Any disputes shall be resolved in the appropriate jurisdiction.
            </p>
          </section>

          <section>
            <h2>Contact</h2>
            <p className="text-text-secondary">
              For questions about these Terms of Service, please contact us at
              legal@shortlisted.world
            </p>
          </section>
        </div>
      </div>
    </article>
  )
}
