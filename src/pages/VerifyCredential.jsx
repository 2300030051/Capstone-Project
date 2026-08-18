import { useState } from "react";
import {
  ShieldCheck,
  Search,
  ArrowLeft,
  QrCode,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from "lucide-react";

import credentials from "../data/credentials";

function VerifyCredential() {
  const [credentialId, setCredentialId] = useState("");
  const [result, setResult] = useState(null);

  const handleVerify = () => {
    const enteredId = credentialId.trim().toUpperCase();

    if (!enteredId) {
      setResult({
        type: "empty",
      });

      return;
    }

    const credential = credentials.find(
      (item) => item.id.toUpperCase() === enteredId
    );

    if (!credential) {
      setResult({
        type: "not-found",
      });

      return;
    }

    if (credential.status === "REVOKED") {
      setResult({
        type: "revoked",
        credential,
      });

      return;
    }

    setResult({
      type: "valid",
      credential,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a
            href="/"
            className="flex items-center gap-3"
          >
            <div className="rounded-lg bg-blue-600 p-2">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h1 className="font-bold">
                SACV
              </h1>

              <p className="text-xs text-slate-400">
                Secure Academic Credential Verification
              </p>
            </div>
          </a>

          <a
            href="/"
            className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </a>

        </div>
      </header>

      {/* Main */}
      <main className="px-6 py-16">

        <div className="mx-auto max-w-2xl">

          {/* Heading */}
          <div className="text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/10 text-blue-500">
              <Search size={30} />
            </div>

            <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-blue-500">
              Credential Verification
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Verify an Academic Credential
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-slate-400">
              Enter the unique credential ID provided by the student
              to verify the authenticity of an academic credential.
            </p>

          </div>

          {/* Verification Form */}
          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/60 p-8">

            <label
              htmlFor="credentialId"
              className="mb-3 block text-sm font-medium text-slate-300"
            >
              Credential ID
            </label>

            <input
              id="credentialId"
              type="text"
              value={credentialId}
              onChange={(event) => {
                setCredentialId(event.target.value);
                setResult(null);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleVerify();
                }
              }}
              placeholder="Example: SACV-2026-000123"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-blue-500"
            />

            <button
              onClick={handleVerify}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-700"
            >
              <Search size={18} />
              Verify Credential
            </button>

            {/* QR button */}
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 px-5 py-3 font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white">
              <QrCode size={19} />
              Scan QR Code
            </button>

          </div>

          {/* Result */}
          {result && (
            <VerificationResult result={result} />
          )}

        </div>

      </main>

    </div>
  );
}

function VerificationResult({ result }) {

  if (result.type === "empty") {
    return (
      <div className="mt-6 flex gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5">

        <AlertCircle
          className="shrink-0 text-yellow-500"
          size={22}
        />

        <div>
          <h3 className="font-semibold text-yellow-400">
            Credential ID Required
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Please enter a credential ID before verifying.
          </p>
        </div>

      </div>
    );
  }

  if (result.type === "not-found") {
    return (
      <div className="mt-6 flex gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-5">

        <XCircle
          className="shrink-0 text-red-500"
          size={22}
        />

        <div>
          <h3 className="font-semibold text-red-400">
            Credential Not Found
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            No academic credential was found with the provided ID.
            Please check the ID and try again.
          </p>
        </div>

      </div>
    );
  }

  const { credential } = result;

  const isValid = result.type === "valid";

  return (
    <div
      className={`mt-6 overflow-hidden rounded-2xl border ${
        isValid
          ? "border-green-500/30"
          : "border-red-500/30"
      }`}
    >

      {/* Status */}
      <div
        className={`p-6 ${
          isValid
            ? "bg-green-500/10"
            : "bg-red-500/10"
        }`}
      >

        <div className="flex items-center gap-4">

          {isValid ? (
            <CheckCircle2
              className="text-green-500"
              size={36}
            />
          ) : (
            <XCircle
              className="text-red-500"
              size={36}
            />
          )}

          <div>

            <h3
              className={`text-xl font-bold ${
                isValid
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {isValid
                ? "Credential Verified"
                : "Credential Revoked"}
            </h3>

            <p className="mt-1 text-sm text-slate-400">
              {isValid
                ? "This academic credential has been successfully verified."
                : "This credential has been revoked by the issuing institution."}
            </p>

          </div>

        </div>

      </div>

      {/* Details */}
      <div className="bg-slate-900/80 p-6">

        <div className="mb-6 flex items-center justify-between">

          <h3 className="text-lg font-semibold">
            Credential Details
          </h3>

          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              isValid
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {credential.status}
          </span>

        </div>

        <div className="grid gap-5 sm:grid-cols-2">

          <Detail
            label="Student Name"
            value={credential.studentName}
          />

          <Detail
            label="Student ID"
            value={credential.studentId}
          />

          <Detail
            label="University"
            value={credential.university}
          />

          <Detail
            label="Degree"
            value={credential.degree}
          />

          <Detail
            label="Department"
            value={credential.department}
          />

          <Detail
            label="Graduation Year"
            value={credential.graduationYear}
          />

          <Detail
            label="Issue Date"
            value={credential.issueDate}
          />

          <Detail
            label="CGPA"
            value={credential.cgpa}
          />

          <Detail
            label="Credential ID"
            value={credential.id}
          />

        </div>

      </div>

    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-medium text-slate-200">
        {value}
      </p>
    </div>
  );
}

export default VerifyCredential;