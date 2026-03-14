export default function EdgeMetricsStripePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 opacity-90" />
        <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              EdgeMetrics Analytics Ltd
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Data-driven analytics, prediction tools, and digital intelligence products.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              EdgeMetrics Analytics Ltd builds analytics products, educational digital resources, and predictive insight tools across sports analytics, trading research, and data-led decision support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-2xl bg-white px-6 py-3 font-medium text-slate-950 shadow-lg shadow-white/10 transition hover:scale-[1.02]"
              >
                Explore Services
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-900/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Business Focus</p>
            <p className="mt-3 text-slate-200">Analytics products, digital tools, subscription content, and business intelligence services.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Delivery Model</p>
            <p className="mt-3 text-slate-200">Web-based dashboards, downloadable digital products, and client-focused analytics solutions.</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Audience</p>
            <p className="mt-3 text-slate-200">Individuals, businesses, analysts, and organisations seeking structured insight and decision support.</p>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">About EdgeMetrics</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">A modern analytics company built around practical insight.</h2>
          </div>
          <div className="space-y-5 text-slate-300 leading-8">
            <p>
              EdgeMetrics Analytics Ltd is a UK-based analytics business focused on developing clear, useful, and commercially relevant insight products. We combine structured data analysis, predictive methods, and digital delivery to create tools that help users understand trends, probabilities, and performance.
            </p>
            <p>
              Our work spans digital publications, analytics dashboards, research-driven reports, and subscription-based information services designed for a modern online audience.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">What We Do</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Core services and products</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: 'Analytics Dashboards',
              text: 'Interactive web-based dashboards presenting model outputs, structured insights, and performance summaries.',
            },
            {
              title: 'Digital Products',
              text: 'Downloadable guides, calculators, templates, and business resources for specialist audiences.',
            },
            {
              title: 'Subscription Content',
              text: 'Recurring access to premium insight, prediction outputs, and curated research content.',
            },
            {
              title: 'Custom Analytics Support',
              text: 'Research-led analytics services and bespoke insight solutions for selected business use cases.',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-slate-950/20">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            'Sports analytics and probability-based forecasting',
            'Trading research, market monitoring, and model-driven insight',
            'Educational and commercial digital products delivered online',
          ].map((point) => (
            <div key={point} className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/8 to-white/5 p-6">
              <p className="text-base leading-7 text-slate-200">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/5">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">How We Operate</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Digital-first, research-led, and scalable.</h2>
            </div>
            <div className="space-y-4 text-slate-300 leading-8">
              <p>
                Our business model is built around online delivery. Products and services may be offered through websites, member access portals, secure digital downloads, subscriptions, and direct client engagement.
              </p>
              <p>
                This enables EdgeMetrics Analytics Ltd to serve customers efficiently while continuing to develop new data products and specialist analytics offerings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Contact</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Get in touch with EdgeMetrics Analytics Ltd</h2>
            <p className="mt-6 max-w-xl text-slate-300 leading-8">
              For product enquiries, digital services, business partnerships, or customer support, please contact us using the details below.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="space-y-6 text-slate-200">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Company</p>
                <p className="mt-2 text-lg font-medium">EdgeMetrics Analytics Ltd</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</p>
                <p className="mt-2 text-lg">contact@edgemetricsanalytics.com</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Website</p>
                <p className="mt-2 text-lg">www.edgemetricsanalytics.com</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Business Activity</p>
                <p className="mt-2 leading-7 text-slate-300">
                  Analytics services, web-based information products, digital content, subscription services, and data-led research solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 EdgeMetrics Analytics Ltd. All rights reserved.</p>
          <p>Built for digital products, analytics services, and subscription-based delivery.</p>
        </div>
      </footer>
    </div>
  );
}
