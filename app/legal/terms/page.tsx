import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { pageMetadata } from '@/lib/seo';
import { Eyebrow } from '@/components/ds';

export const metadata = pageMetadata.terms();

export default function TermsPage() {
  const lastUpdated = 'December 16, 2026';

  return (
    <div className="min-h-screen py-16">
      <div className="container">
        <div className="max-w-4xl">
          {/* Header */}
          <div className="mb-12 grid gap-4">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="ds-h1" data-size="index">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">Last updated: {lastUpdated}</p>
          </div>

          <div className="space-y-6">
            {/* Service Agreement */}
            <Card>
              <CardHeader>
                <CardTitle>Service Agreement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  These terms govern the provision of AI agent reliability and
                  LLM cost engineering services by Easelect LTD, a company
                  incorporated in England and Wales (Company Number: 15983917).
                </p>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Services Provided</h3>
                  <ul className="text-sm space-y-1">
                    <li>• AI Agent Production-Readiness Audits</li>
                    <li>• LLM Cost Teardowns and cost engineering</li>
                    <li>• Fractional AI architecture (retainer)</li>
                    <li>• Advisory and technical consulting</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Service Delivery */}
            <Card>
              <CardHeader>
                <CardTitle>Service Delivery Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Project Execution</h3>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>
                        All work performed remotely unless otherwise agreed
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>
                        Deliverables provided as agreed in project scope
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Regular progress updates and communication</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>
                        Source code ownership transferred upon full payment
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">
                    Client Responsibilities
                  </h3>
                  <ul className="text-sm space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Provide necessary access to systems and data</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Ensure compliance with applicable regulations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span>Timely review and feedback on deliverables</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Payment & Billing */}
            <Card>
              <CardHeader>
                <CardTitle>Payment & Billing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h3 className="font-semibold mb-2">Payment Terms</h3>
                    <ul className="text-sm space-y-1">
                      <li>• Net 15 days from invoice date</li>
                      <li>• Late fees: 1.5% per month</li>
                      <li>• Payments in USD, EUR, or GBP</li>
                      <li>• VAT added as applicable</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Project Structure</h3>
                    <ul className="text-sm space-y-1">
                      <li>• Fixed projects: 50% upfront</li>
                      <li>• Time & materials: Monthly billing</li>
                      <li>• Retainers: Quarterly terms available</li>
                      <li>• Expenses billed separately</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Intellectual Property */}
            <Card>
              <CardHeader>
                <CardTitle>Intellectual Property</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Work Product</h3>
                  <p className="text-sm mb-3">
                    All custom code, documentation, and deliverables created
                    specifically for your project become your property upon full
                    payment.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Pre-existing IP</h3>
                  <p className="text-sm">
                    Tools, frameworks, and general methodologies developed prior
                    to engagement remain our intellectual property but are
                    licensed for your use as part of the delivered solution.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Limitation of Liability */}
            <Card>
              <CardHeader>
                <CardTitle>Limitation of Liability</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-lg border border-warning/40 bg-warning/10 p-4">
                  <h3 className="mb-2 font-semibold text-warning">
                    Important Notice
                  </h3>
                  <p className="text-sm text-foreground">
                    Our total liability for any claims arising from our services
                    is limited to the total amount paid for the specific project
                    or service period in question.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Professional Indemnity</h3>
                  <p className="text-sm">
                    We operate with standard business practices to cover errors
                    and omissions in our professional services.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Force Majeure</h3>
                  <p className="text-sm">
                    Neither party shall be liable for delays or failures due to
                    circumstances beyond reasonable control, including but not
                    limited to natural disasters, war, or government actions.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Termination */}
            <Card>
              <CardHeader>
                <CardTitle>Termination</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Project Completion</h3>
                    <p className="text-sm">
                      Services are complete when all agreed deliverables have
                      been provided and accepted by the client.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Early Termination</h3>
                    <p className="text-sm">
                      Either party may terminate with 14 days written notice.
                      Client is responsible for payment of work completed to
                      termination date.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Digital products */}
            <Card>
              <CardHeader>
                <CardTitle>Digital Products</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <p>
                  Easelect LTD also makes a digital product, the Claude Code
                  Reliability and Cost Kit, described at{' '}
                  <a className="underline" href="/kit">
                    serbyn.io/kit
                  </a>
                  . The sections above on service delivery and payment apply to
                  consulting work and do not apply to it.
                </p>
                <p>
                  The kit is sold through Polar, which acts as the merchant of
                  record. Polar takes the payment, charges any tax that applies
                  in your country and issues the receipt. Polar&apos;s own terms
                  apply to the payment.
                </p>
                <p>
                  The kit is a single payment. After payment you can download a
                  ZIP file. It is for your own use: you may run it on your
                  machines and in your work, and you may not resell the archive
                  or share it publicly. The open-source parts inside it keep
                  their own MIT licences.
                </p>
                <p>
                  The kit reads log files on your machine and produces a report.
                  Its flags and cost figures are estimates that point you to
                  things worth checking. It is provided as is, with no promise
                  that it finds every problem or that it lowers your costs.
                </p>
                <p>
                  Refunds for the kit are covered by the{' '}
                  <a className="underline" href="/legal/refunds">
                    Refund Policy
                  </a>
                  .
                </p>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 p-4 rounded-lg">
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Easelect LTD</strong>
                    </p>
                    <p>
                      Office 12, Initial Business Centre, Wilson Business Park
                    </p>
                    <p>Manchester, M40 8WN, United Kingdom</p>
                    <p>Email: serbyn.vitalii@gmail.com</p>
                    <p>Company Number: 15983917</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  These terms are governed by English law and subject to the
                  exclusive jurisdiction of English courts.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
