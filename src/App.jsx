import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import VerifyCredential from "./pages/VerifyCredential";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <main>

        {/* Hero */}
        <section
          id="home"
          className="flex min-h-[80vh] items-center justify-center px-6"
        >
          <div className="text-center">

            <p className="mb-4 text-sm font-medium uppercase tracking-widest text-blue-500">
              Secure • Trusted • Verifiable
            </p>

            <h1 className="max-w-4xl text-5xl font-bold leading-tight md:text-6xl">
              Secure Academic
              <span className="block text-blue-500">
                Credential Verification
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-400">
              Verify academic credentials securely, instantly, and
              transparently with our trusted digital verification platform.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <a
                href="/verify"
                className="rounded-lg bg-blue-600 px-6 py-3 font-semibold transition hover:bg-blue-700"
              >
                Verify Credential
              </a>

              <button className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:bg-slate-800">
                University Portal
              </button>

            </div>

          </div>
        </section>

        {/* Features */}
        <section
          id="about"
          className="border-y border-slate-800 bg-slate-900/40 px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">

            <div className="mx-auto max-w-2xl text-center">

              <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
                Why SACV?
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Built for secure credential verification
              </h2>

              <p className="mt-4 text-slate-400">
                A trusted platform designed to help universities,
                students, and organizations verify academic credentials
                with confidence.
              </p>

            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">

              <FeatureCard
                icon="🔐"
                title="Secure & Tamper Resistant"
                description="Academic credentials are protected using cryptographic techniques to help prevent unauthorized modification and fraud."
              />

              <FeatureCard
                icon="⚡"
                title="Instant Verification"
                description="Verify credentials quickly using a unique credential ID or QR code without relying on manual certificate verification."
              />

              <FeatureCard
                icon="🎓"
                title="Trusted Academic Credentials"
                description="Universities can securely issue and manage digital credentials that can be verified by employers and other institutions."
              />

            </div>

          </div>
        </section>

        {/* How It Works */}
        <section className="bg-slate-950 px-6 py-20">

          <div className="mx-auto max-w-7xl">

            <div className="mx-auto max-w-2xl text-center">

              <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
                How It Works
              </p>

              <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                Verify credentials in four simple steps
              </h2>

              <p className="mt-4 text-slate-400">
                From issuing an academic credential to verifying its
                authenticity, SACV makes the process simple and secure.
              </p>

            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-4">

              <Step number="01" title="Issue Credential">
                An authorized university issues a digital academic
                credential to the student.
              </Step>

              <Step number="02" title="Secure Credential">
                The credential is protected using cryptographic
                techniques to detect unauthorized changes.
              </Step>

              <Step number="03" title="Share Credential">
                Students can share their credential using a unique
                ID or QR code.
              </Step>

              <Step number="04" title="Verify Credential">
                Employers or institutions can instantly verify the
                authenticity and current status.
              </Step>

            </div>

          </div>

        </section>

        {/* CTA */}
        <section className="border-t border-slate-800 bg-slate-900/50 px-6 py-20">

          <div className="mx-auto max-w-4xl text-center">

            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to verify an academic credential?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Quickly verify the authenticity of an academic credential
              using its unique credential ID.
            </p>

            <a
              href="/verify"
              className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-700"
            >
              Verify Credential
            </a>

          </div>

        </section>

      </main>

    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-7 transition hover:-translate-y-1 hover:border-blue-500/50">

      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-2xl">
        {icon}
      </div>

      <h3 className="text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-400">
        {description}
      </p>

    </div>
  );
}

function Step({ number, title, children }) {
  return (
    <div className="text-center">

      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-blue-500/30 bg-blue-500/10 text-xl font-bold text-blue-500">
        {number}
      </div>

      <h3 className="mt-5 text-lg font-semibold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-400">
        {children}
      </p>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/verify"
          element={<VerifyCredential />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;