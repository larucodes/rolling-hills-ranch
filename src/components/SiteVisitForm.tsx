import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, Phone, Download } from 'lucide-react';
import { PLOT_OPTIONS, PROJECT_INFO } from '../data/projectData';

interface SiteVisitSubmission {
  name: string;
  phone: string;
  plotSize: number;
  submittedAt: string;
}

interface SiteVisitFormProps {
  preferredGuntas: number;
  onPreferredGuntasChange: (guntas: number) => void;
  onSubmitSuccess: (message: string) => void;
  onDownloadBrochure: () => void;
}

const STORAGE_KEY = 'rhr_latest_site_visit';

export function SiteVisitForm({
  preferredGuntas,
  onPreferredGuntasChange,
  onSubmitSuccess,
  onDownloadBrochure,
}: SiteVisitFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submitted, setSubmitted] = useState<SiteVisitSubmission | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SiteVisitSubmission) : null;
    } catch {
      return null;
    }
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const nextErrors: { name?: string; phone?: string } = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const entry: SiteVisitSubmission = {
      name: trimmedName,
      phone: phone.trim(),
      plotSize: preferredGuntas,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }

    setSubmitted(entry);
    setName('');
    setPhone('');
    onSubmitSuccess(
      `Site visit request received for ${entry.name} (${entry.plotSize} Guntas). Our team will call you shortly.`
    );
  };

  const handleReset = () => {
    setSubmitted(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const selectedPlot =
    PLOT_OPTIONS.find((item) => item.guntas === preferredGuntas) ?? PLOT_OPTIONS[1];

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#B85C3E] mb-3">
              Book a Private Site Visit
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1E352B] leading-[1.2] tracking-tight mb-5">
              Walk the 60 acres before you decide.
            </h2>
            <p className="text-base text-[#455047] leading-relaxed mb-8">
              Schedule a guided visit to experience the internal avenues, fruit orchards, and
              weekend villa plots at Rolling Hills Ranch. Our land advisory team will share exact
              pricing, plot availability, and clear-title documentation during your visit.
            </p>

            <div className="space-y-5 pt-6 border-t border-[#DED9CE]">
              <a
                href={PROJECT_INFO.phoneHref}
                className="flex items-start gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E] rounded-sm"
              >
                <span className="w-10 h-10 bg-[#EFECE4] rounded-sm flex items-center justify-center shrink-0 text-[#1E352B] group-hover:bg-[#1E352B] group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-medium text-[#525E55]">Corporate Office Phone</div>
                  <div className="text-base font-semibold text-[#1E352B] tabular-nums group-hover:text-[#B85C3E] transition-colors">
                    {PROJECT_INFO.phone}
                  </div>
                </div>
              </a>

              <a
                href={PROJECT_INFO.emailHref}
                className="flex items-start gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B85C3E] rounded-sm"
              >
                <span className="w-10 h-10 bg-[#EFECE4] rounded-sm flex items-center justify-center shrink-0 text-[#1E352B] group-hover:bg-[#1E352B] group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-xs font-medium text-[#525E55]">Email Enquiries</div>
                  <div className="text-base font-semibold text-[#1E352B] group-hover:text-[#B85C3E] transition-colors">
                    {PROJECT_INFO.email}
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DED9CE]">
              <button
                type="button"
                onClick={onDownloadBrochure}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E352B] hover:text-[#B85C3E] transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download 60-Acre Project Brochure</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#DED9CE] rounded-sm p-6 sm:p-10">
              {submitted ? (
                <div className="py-6">
                  <div className="w-12 h-12 rounded-sm bg-[#EBF1EC] text-[#1E352B] flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#1E352B] mb-2">
                    Thank you, {submitted.name}.
                  </h3>
                  <p className="text-sm text-[#4A554C] leading-relaxed mb-6 max-w-lg">
                    Your site visit enquiry for a{' '}
                    <strong className="text-[#1E352B]">{submitted.plotSize}-Gunta</strong> farmland
                    plot has been recorded. A representative from {PROJECT_INFO.brand} will reach
                    out to <strong className="text-[#1E352B] tabular-nums">{submitted.phone}</strong>{' '}
                    to confirm your preferred date and directions.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-[#DED9CE]">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-semibold text-[#1E352B] bg-[#EFECE4] hover:bg-[#E3DDD0] rounded-sm transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                    <span className="text-xs text-[#6B746D]">
                      Saved on {submitted.submittedAt}
                    </span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-[#1E352B] mb-1">
                      Schedule Your Visit
                    </h3>
                    <p className="text-sm text-[#525E55]">
                      Share your details and preferred plot size for pricing and site directions.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-name"
                      className="block text-sm font-medium text-[#1E352B] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="visitor-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Enter your full name"
                      className={`w-full px-4 py-3 text-sm bg-[#FAF9F5] border rounded-sm text-[#1C241E] placeholder:text-[#7E877F] focus:outline-none focus:ring-2 focus:ring-[#B85C3E] transition-colors ${
                        errors.name ? 'border-[#A63A24]' : 'border-[#D1CBBF]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#A63A24]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="visitor-phone"
                      className="block text-sm font-medium text-[#1E352B] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="visitor-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="+91 98765 43210"
                      className={`w-full px-4 py-3 text-sm bg-[#FAF9F5] border rounded-sm text-[#1C241E] placeholder:text-[#7E877F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B85C3E] transition-colors ${
                        errors.phone ? 'border-[#A63A24]' : 'border-[#D1CBBF]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-[#A63A24]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-plot-size"
                      className="block text-sm font-medium text-[#1E352B] mb-1.5"
                    >
                      Preferred Plot Size
                    </label>
                    <select
                      id="preferred-plot-size"
                      name="plotSize"
                      value={preferredGuntas}
                      onChange={(e) => onPreferredGuntasChange(Number(e.target.value))}
                      className="w-full px-4 py-3 text-sm bg-[#FAF9F5] border border-[#D1CBBF] rounded-sm text-[#1C241E] focus:outline-none focus:ring-2 focus:ring-[#B85C3E] transition-colors"
                    >
                      {PLOT_OPTIONS.map((option) => (
                        <option key={option.guntas} value={option.guntas}>
                          {option.guntas} Guntas — {option.sqYards} Sq. Yds. /{' '}
                          {option.sqFeet.toLocaleString('en-IN')} Sq. Ft.
                        </option>
                      ))}
                    </select>
                    <p className="mt-1.5 text-xs text-[#525E55]">
                      Selected parcel: {selectedPlot.sqYards} Sq. Yds. · {selectedPlot.villaFootprint}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#B85C3E] hover:bg-[#9A4A30] rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E352B] focus-visible:ring-offset-2"
                  >
                    Confirm Site Visit Request
                  </button>

                  <p className="text-xs text-[#6B746D] leading-relaxed">
                    Your contact details are used solely to arrange your site visit and share
                    official {PROJECT_INFO.name} pricing and layout documents.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
