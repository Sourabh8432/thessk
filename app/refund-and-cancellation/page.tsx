export default function RefundAndCancellation() {
  return (
    <div className="w-full">
      <div className="mx-auto max-w-4xl px-5 py-12 md:px-8 md:py-20">
        <div className="mb-10 border-b border-black/10 pb-8">
          <h1 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">Refund &amp; Cancellation</h1>
          <p className="mt-4 text-sm text-black/70">Last Updated: May 2026</p>
        </div>

        <div className="space-y-8">
          <section>
            <h2 className="mb-3 text-xl font-black tracking-tight">
              01. Cancellation Policy
            </h2>
            <div className="text-base leading-relaxed text-black/75 space-y-4">
              <p>At THESSK, we understand that business plans can change. Our cancellation policy is designed to be fair to both the client and our development team.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Clients can cancel a project request at any time before the formal project commencement.</li>
                <li>Once a project has started and the initial deposit has been paid, cancellation requests must be submitted in writing.</li>
                <li>In the event of cancellation after project commencement, the client is responsible for paying for the work completed up to the date of cancellation.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-black tracking-tight">
              02. Refund Policy
            </h2>
            <div className="text-base leading-relaxed text-black/75 space-y-4">
              <p>Due to the nature of digital services (Web Development, App Development, Design), our refund policy is as follows:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><span className="font-bold text-black">Initial Deposits:</span> The initial deposit (advance payment) is generally non-refundable once the research and design phase has begun.</li>
                <li><span className="font-bold text-black">Milestone Payments:</span> Payments made for completed milestones are non-refundable.</li>
                <li><span className="font-bold text-black">Third-Party Costs:</span> Fees paid for domain names, hosting services, SSL certificates, or premium third-party plugins/API credits are non-refundable under any circumstances as these are paid to external providers.</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-black tracking-tight">
              03. Exceptions
            </h2>
            <div className="text-base leading-relaxed text-black/75 space-y-4">
              <p>Refunds may be considered on a case-by-case basis if THESSK fails to deliver the project as per the agreed specifications and within a reasonable timeframe (excluding delays caused by the client).</p>
              <p>Any refund approved will be processed within 15-30 business days and will be credited back to the original payment method or as mutually agreed.</p>
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-xl font-black tracking-tight">
              04. Contact for Refunds
            </h2>
            <div className="text-base leading-relaxed text-black/75 space-y-4">
              <p>To request a cancellation or discuss a refund, please contact us immediately with your project details and the reason for the request.</p>
            </div>
          </section>

          <section className="bg-black text-white p-12 border border-white/10">
            <h2 className="text-xl font-black uppercase tracking-widest mb-6">Billing Support</h2>
            <p className="text-sm font-mono text-white/60 mb-6">Reach out for any payment or billing related queries.</p>
            <div className="space-y-2 text-sm font-mono">
              <p className="text-[#ff4d4d]">Email: sourabhsharmakhandal37@gmail.com</p>
              <p>WhatsApp: +91 83026 48076</p>
              <p>Jaipur, Rajasthan, India</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
