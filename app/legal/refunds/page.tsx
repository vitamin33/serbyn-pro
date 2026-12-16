import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Eyebrow, TextLink } from '@/components/ds';
import { CONTACT, KIT } from '@/lib/facts';
import { createMetadata, siteConfig } from '@/lib/seo';

export const metadata = createMetadata({
  title: 'Refund Policy',
  description: `Refund policy for serbyn.io. The ${KIT.name} can be refunded in full within ${KIT.refundDays} days of payment. Consulting work follows its own agreement.`,
  canonicalUrl: `${siteConfig.url}/legal/refunds`,
});

export default function RefundPolicyPage() {
  const lastUpdated = 'December 16, 2026';

  return (
    <div className="min-h-screen py-16">
      <div className="container">
        <div className="max-w-4xl">
          <div className="mb-12 grid gap-4">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="ds-h1" data-size="index">
              Refund Policy
            </h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Digital products</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  This covers the <TextLink href="/kit">{KIT.name}</TextLink>, a
                  digital download sold for {KIT.price} as a single payment.
                </p>
                <p>
                  You can ask for a full refund within {KIT.refundDays} days of
                  the payment date. You do not need to give a reason, and it
                  does not matter whether you have downloaded the file.
                </p>
                <p>
                  To ask for a refund, write to{' '}
                  <TextLink href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </TextLink>{' '}
                  from the email address you used at checkout, or include the
                  order number from your receipt.
                </p>
                <p>
                  The payment is handled by Polar, the merchant of record for
                  this product. The refund goes back through Polar to the
                  payment method you used. How long it takes to show on your
                  statement depends on your bank or card issuer.
                </p>
                <p>
                  After {KIT.refundDays} days, write to me anyway if the kit
                  does not work as the product page describes. I will try to fix
                  the problem first.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Consulting services</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Audits, reviews, retainers and advisory work are invoiced by{' '}
                  {CONTACT.company} under a separate agreement. Payment and
                  termination for that work follow the{' '}
                  <TextLink href="/legal/terms">Terms of Service</TextLink> and
                  the scope agreed for the engagement.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Your legal rights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  This policy adds to the rights you have under the consumer law
                  of your country. It does not replace or limit them.
                </p>
                <p className="text-sm text-muted-foreground">
                  {CONTACT.company}, Company Number 15983917, registered in
                  England and Wales.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
