export default function Footer() {
  return (
    <footer className="mt-16 w-full bg-[#f2f4f6]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-16">
        <div className="space-y-5 text-center sm:text-left">
          <span className="text-2xl font-extrabold text-[#004e61]">
            MediFund.lk
          </span>

          <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#3e4948] sm:mx-0">
            The Clinical Sanctuary for medical crowdfunding in Sri Lanka.
            Connecting patients with kindness.
          </p>

          <div className="flex justify-center gap-4 sm:justify-start">
            <a
              href="#"
              aria-label="Website"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow-sm transition-all hover:bg-[#004e61]"
            >
              <span className="grayscale brightness-0 transition-all duration-300 [a:hover_&]:invert">
                🌐
              </span>
            </a>

            <a
              href="#"
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-black shadow-sm transition-all hover:bg-[#004e61] hover:text-white"
            >
              @
            </a>
          </div>
        </div>

        <div className="space-y-5 text-center sm:text-left">
          <h4 className="font-bold text-[#004e61]">Causes</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                Cancer Fundraisers
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                Kidney Care
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                Emergency Relief
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-5 text-center sm:text-left">
          <h4 className="font-bold text-[#004e61]">Company</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                How it Works
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                Trust &amp; Safety
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                About Us
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-5 text-center sm:text-left">
          <h4 className="font-bold text-[#004e61]">Legal</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                Terms of Service
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#6e7979] transition hover:text-[#004e61]"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[#dce3e5] px-4 py-6 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <p className="text-xs text-[#6e7979]">
          © {new Date().getFullYear()} MediFund.lk - © 2026 MediFund.lk - The
          Clinical Sanctuary | மருத்துவ நம்பிக்கையின் தளம்
        </p>

        <div className="flex flex-col gap-2 text-xs font-semibold text-[#6e7979] sm:flex-row sm:gap-6">
          <span>Verified by Sri Lanka Medical Council</span>
          <span>MOH Approved Platform</span>
        </div>
      </div>
    </footer>
  );
}
