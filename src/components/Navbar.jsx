import { ShieldCheck, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-blue-600 p-2">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h1 className="font-bold text-white">
              SACV
            </h1>

            <p className="text-xs text-slate-400">
              Secure Academic Credential Verification
            </p>
          </div>
        </div>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#home"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Home
          </a>

          <a
            href="#verify"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            Verify Credential
          </a>

          <a
            href="#about"
            className="text-sm text-slate-300 transition hover:text-white"
          >
            About
          </a>

          <button className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
            University Login
          </button>
        </div>

        {/* Mobile menu button */}
        <button className="rounded-lg border border-slate-700 p-2 text-slate-300 md:hidden">
          <Menu size={22} />
        </button>

      </div>
    </nav>
  );
}

export default Navbar;