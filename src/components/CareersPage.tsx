import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { VETRO_BUSINESS } from '../data/vetroData';
import { OfferLetterVerification } from './OfferLetterVerification';
import { ResilientImage } from './ResilientImage';

export type CareerDepartment =
  | 'All'
  | 'Showroom & Sales'
  | 'Operations & Logistics'
  | 'Design & Marketing';

export interface CareerRole {
  id: string;
  title: string;
  department: Exclude<CareerDepartment, 'All'>;
  location: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

const CAREER_ROLES: CareerRole[] = [
  {
    id: 'showroom-trade-consultant',
    title: 'Showroom & Trade Account Consultant',
    department: 'Showroom & Sales',
    location: 'St Kilda Road, Melbourne',
    employmentType: 'Full-Time',
    summary:
      'Guide interior designers, architects, retail stockists, and private clients through Vetro’s European-inspired furniture collections at our St Kilda Road showroom.',
    responsibilities: [
      'Host private showroom appointments and present timber, stone, marble, and upholstery finish samples.',
      'Prepare tailored trade quotations, specification schedules, and stock availability updates.',
      'Build lasting partnerships with Melbourne and national retail, commercial, and hospitality specifiers.',
    ],
    requirements: [
      'Previous experience in furniture retail, interior design consultation, or B2B trade sales.',
      'Strong eye for contemporary proportions, natural materials, and spatial styling.',
      'Clear, responsive communication and organised CRM/quote follow-through.',
    ],
  },
  {
    id: 'logistics-dispatch-coordinator',
    title: 'Warehouse & National Dispatch Coordinator',
    department: 'Operations & Logistics',
    location: 'Melbourne Distribution Centre',
    employmentType: 'Full-Time',
    summary:
      'Coordinate Melbourne inventory receiving, quality inspection, and 48-hour dispatch scheduling for eligible in-stock trade and retail orders nationwide.',
    responsibilities: [
      'Manage daily pick, pack, and carrier bookings across Melbourne metro and interstate freight partners.',
      'Oversee incoming container unloads and conduct pre-dispatch quality checks on stone, oak, and upholstered pieces.',
      'Maintain accurate Stock On Hand (SOH) records alongside the customer care and sales desks.',
    ],
    requirements: [
      'Experience in furniture warehousing, freight coordination, or wholesale distribution operations.',
      'Confidence handling delicate natural stone, timber veneer, and boxed furniture consignments.',
      'High attention to detail and ability to coordinate tight 48-hour dispatch windows.',
    ],
  },
  {
    id: 'interior-styling-marketing-coordinator',
    title: 'Visual Merchandising & Styling Coordinator',
    department: 'Design & Marketing',
    location: 'St Kilda Road, Melbourne',
    employmentType: 'Full-Time / Part-Time',
    summary:
      'Curate St Kilda showroom vignettes, seasonal lookbook photography, and digital catalogue presentation across Vetro’s 8 core collections.',
    responsibilities: [
      'Refresh showroom floor layouts to spotlight new seasonal arrivals across dining, living, and outdoor zones.',
      'Coordinate studio photography shoots, material flat-lays, and digital flipbook catalogue updates.',
      'Collaborate on trade fair installations including the Australian International Furniture Fair (AIFF).',
    ],
    requirements: [
      'Background in interior styling, visual merchandising, or design communications.',
      'Portfolio demonstrating warm minimalist, contemporary residential, or hospitality styling.',
      'Collaborative, hands-on approach to working alongside showroom and product teams.',
    ],
  },
  {
    id: 'catalogue-ecommerce-specialist',
    title: 'Digital Catalogue & Trade Portal Specialist',
    department: 'Design & Marketing',
    location: 'St Kilda Road, Melbourne (Hybrid)',
    employmentType: 'Full-Time',
    summary:
      'Keep Vetro’s online product catalogue, technical specification sheets, and trade portal accurate, fast, and effortless for Australian specifiers.',
    responsibilities: [
      'Publish verified product listings, dimensions, material specs, and high-resolution image galleries.',
      'Support trade account onboarding and streamline digital enquiry workflows.',
      'Audit product photography consistency and maintain clean category taxonomy across all collections.',
    ],
    requirements: [
      'Experience managing product catalogues in e-commerce or B2B wholesale environments.',
      'Detail-oriented approach to SKU hygiene, dimensions, and imagery standards.',
      'Comfort working across web CMS tools, spreadsheets, and image assets.',
    ],
  },
];

const CAREER_PILLARS = [
  {
    icon: Compass,
    title: 'European Design Sensibility',
    description:
      'Work closely with curated contemporary silhouettes in natural white oak, travertine, Gold Jade marble, and architectural upholstery.',
  },
  {
    icon: Users,
    title: 'Trade & Design Community',
    description:
      'Collaborate daily with Australia’s leading interior designers, architects, boutique hospitality venues, and retail partners.',
  },
  {
    icon: Layers,
    title: 'Hands-On Ownership',
    description:
      'Be part of a focused Melbourne studio where showroom styling, logistics, and customer care work directly side by side.',
  },
  {
    icon: Sparkles,
    title: 'Showroom & Fair Presence',
    description:
      'Contribute to seasonal showroom transformations at 78–80 St Kilda Road and major national industry exhibitions.',
  },
];

const DEPARTMENTS: CareerDepartment[] = [
  'All',
  'Showroom & Sales',
  'Operations & Logistics',
  'Design & Marketing',
];

export function CareersPage() {
  const [selectedDepartment, setSelectedDepartment] = useState<CareerDepartment>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string>(CAREER_ROLES[0].id);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [selectedRoleTitle, setSelectedRoleTitle] = useState(CAREER_ROLES[0].title);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const visibleRoles =
    selectedDepartment === 'All'
      ? CAREER_ROLES
      : CAREER_ROLES.filter((role) => role.department === selectedDepartment);

  const handleApplyForRole = (roleTitle: string) => {
    setSelectedRoleTitle(roleTitle);
    setSubmittedRef(null);
    document.getElementById('careers-application-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmitApplication = (event: FormEvent) => {
    event.preventDefault();
    const ref = `VT-CAR-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setSubmittedRef(ref);
  };

  return (
    <div className="pt-28 lg:pt-36 pb-24 bg-[#F7F4EE] min-h-screen text-[#30251F]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Hero / Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#30251F]/12 mb-16"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-5">
              <img
                src="/src/assets/images/vetro-mark.jpg"
                alt="Vetro Furniture emblem"
                className="w-8 h-8 object-contain border border-[#30251F]/12"
              />
              <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] uppercase">
                Careers at Vetro · Melbourne
              </p>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[1.06] text-[#30251F] mb-6">
              Shape Contemporary Living With Us.
            </h1>

            <p className="text-base sm:text-lg leading-[1.75] text-[#6A5D54] max-w-2xl mb-8">
              Based at our St Kilda Road showroom in Melbourne, Vetro Trading Pty Ltd connects global European furniture design with Australian homes, retail stockists, interior designers, and hospitality spaces.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('open-positions')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
              >
                <span>View Open Positions ({CAREER_ROLES.length})</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={() => handleApplyForRole('General Expression of Interest')}
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#30251F]/25 text-[#30251F] text-xs font-medium tracking-[0.05em] hover:border-[#30251F] hover:bg-[#E8DFD3]/50 transition-colors cursor-pointer"
              >
                <span>Submit Expression of Interest</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  document.getElementById('offer-verification')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#777B62]/40 bg-[#E8DFD3]/45 text-[#30251F] text-xs font-medium tracking-[0.05em] hover:border-[#30251F] hover:bg-[#E8DFD3]/80 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#5E624D]" />
                <span>Verify Offer Reference</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E8DFD3] border border-[#30251F]/10">
              <ResilientImage
                src="/src/assets/images/product_sano_sideboard_1796366601350.jpg"
                alt="Vetro Furniture St Kilda Melbourne showroom interior"
                fallbackTitle="Vetro Melbourne Studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#F7F4EE]/94 backdrop-blur-sm px-4 py-3 border border-[#30251F]/10 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] tracking-[0.14em] uppercase text-[#777B62]">
                    Studio & Showroom
                  </p>
                  <p className="text-xs font-medium text-[#30251F]">{VETRO_BUSINESS.address}</p>
                </div>
                <MapPin className="w-4 h-4 text-[#777B62] shrink-0" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Life & Culture at Vetro */}
        <div className="mb-20">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-2">
              Why Vetro Trading
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#30251F]">
              Craft, Materiality &amp; Momentum
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#30251F]/12">
            {CAREER_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="pt-8 pb-8 lg:py-9 sm:pr-7 lg:px-6 first:lg:pl-0 last:lg:pr-0 border-b lg:border-b-0 lg:border-r last:border-r-0 border-[#30251F]/10"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-full bg-[#E8DFD3]/75 text-[#30251F] flex items-center justify-center">
                      <Icon className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs tabular-nums text-[#6A5D54]/70">0{idx + 1}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#30251F] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#6A5D54] leading-relaxed">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Open Positions Section */}
        <section id="open-positions" aria-labelledby="open-positions-heading" className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-[#30251F]/12">
            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-[#777B62] mb-2">
                Current Opportunities
              </p>
              <h2
                id="open-positions-heading"
                className="font-serif text-3xl sm:text-4xl font-normal text-[#30251F]"
              >
                Open Positions
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter career opportunities by department"
            >
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={selectedDepartment === dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer ${
                    selectedDepartment === dept
                      ? 'bg-[#30251F] text-[#F7F4EE]'
                      : 'bg-[#E8DFD3]/70 text-[#30251F] hover:bg-[#E8DFD3]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visibleRoles.map((role) => {
              const isExpanded = expandedRoleId === role.id;
              return (
                <article
                  key={role.id}
                  className="bg-[#FFFFFF] border border-[#30251F]/12 transition-colors hover:border-[#30251F]/28"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedRoleId(isExpanded ? '' : role.id)}
                    className="w-full p-6 sm:p-8 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#777B62] mb-2">
                        <span className="font-semibold tracking-[0.08em] uppercase">
                          {role.department}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#6A5D54]">
                          <MapPin className="w-3.5 h-3.5" />
                          {role.location}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#6A5D54]">
                          <Clock className="w-3.5 h-3.5" />
                          {role.employmentType}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-[#30251F]">
                        {role.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                      <span className="text-xs font-semibold tracking-[0.05em] text-[#30251F]">
                        {isExpanded ? 'Hide Details' : 'View Role'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#30251F] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-[#30251F]/10 space-y-6">
                      <p className="text-sm sm:text-[15px] text-[#6A5D54] leading-relaxed max-w-3xl">
                        {role.summary}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                          <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#30251F] mb-3">
                            Key Responsibilities
                          </h4>
                          <ul className="space-y-2.5 text-sm text-[#6A5D54]">
                            {role.responsibilities.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[#777B62] shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold tracking-[0.1em] uppercase text-[#30251F] mb-3">
                            What You Bring
                          </h4>
                          <ul className="space-y-2.5 text-sm text-[#6A5D54]">
                            {role.requirements.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[#30251F]/50 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => handleApplyForRole(role.title)}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
                        >
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>Apply for This Role</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* Offer Letter Reference Verification Section */}
        <div className="mb-20 py-12 sm:py-14 px-5 sm:px-10 bg-[#EFEAE1]/75 border border-[#30251F]/10 rounded-2xl">
          <OfferLetterVerification embedded theme="vetro" />
        </div>

        {/* Application Form */}
        <section
          id="careers-application-form"
          aria-labelledby="apply-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 border-t border-[#30251F]/12"
        >
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#777B62]">
              Direct Studio Application
            </p>
            <h2 id="apply-heading" className="font-serif text-3xl sm:text-4xl font-normal text-[#30251F]">
              Apply to Join Vetro
            </h2>
            <p className="text-sm text-[#6A5D54] leading-relaxed">
              Whether applying for an open position or sharing a general expression of interest in showroom consultancy, design styling, or logistics, we welcome thoughtful introductions from passionate people in Melbourne.
            </p>
            <div className="p-6 bg-[#E8DFD3]/65 text-xs text-[#6A5D54] space-y-1.5">
              <p className="font-semibold text-[#30251F]">Melbourne Studio &amp; Enquiries</p>
              <p>{VETRO_BUSINESS.legalName}</p>
              <p>{VETRO_BUSINESS.address}</p>
              <p>
                {VETRO_BUSINESS.email} · {VETRO_BUSINESS.phone}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#30251F]/10 p-7 sm:p-10">
            {submittedRef ? (
              <div className="py-8 space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#777B62] text-[#FFFFFF] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <p className="text-xs tracking-[0.14em] text-[#777B62]">
                  Application Reference {submittedRef}
                </p>
                <h3 className="font-serif text-3xl text-[#30251F]">
                  Thank You for Applying
                </h3>
                <p className="text-sm text-[#6A5D54] leading-relaxed max-w-md">
                  We have received your application for{' '}
                  <span className="font-semibold text-[#30251F]">{selectedRoleTitle}</span>
                  {applicantName ? `, ${applicantName}` : ''}. Our St Kilda leadership team reviews every submission personally and will be in touch if your background aligns.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setCoverNote('');
                    setPortfolioUrl('');
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#777B62] hover:text-[#30251F] cursor-pointer"
                >
                  <span>Submit Another Application</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="career-name"
                      className="block text-xs font-medium text-[#30251F] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="career-name"
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-email"
                      className="block text-xs font-medium text-[#30251F] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="career-email"
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="career-phone"
                      className="block text-xs font-medium text-[#30251F] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+61 ..."
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="career-role"
                      className="block text-xs font-medium text-[#30251F] mb-1.5"
                    >
                      Position of Interest *
                    </label>
                    <select
                      id="career-role"
                      value={selectedRoleTitle}
                      onChange={(e) => setSelectedRoleTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                    >
                      {CAREER_ROLES.map((role) => (
                        <option key={role.id} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                      <option value="General Expression of Interest">
                        General Expression of Interest
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="career-portfolio"
                    className="block text-xs font-medium text-[#30251F] mb-1.5"
                  >
                    LinkedIn, CV, or Portfolio Link
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="career-note"
                    className="block text-xs font-medium text-[#30251F] mb-1.5"
                  >
                    Introduction &amp; Relevant Experience *
                  </label>
                  <textarea
                    id="career-note"
                    rows={5}
                    required
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    placeholder="Tell us about your background in furniture, design, trade sales, or operations..."
                    className="w-full px-3.5 py-2.5 bg-[#F7F4EE]/60 border border-[#30251F]/16 text-sm focus:border-[#777B62] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#30251F] text-[#F7F4EE] text-xs font-semibold tracking-[0.06em] hover:bg-[#777B62] transition-colors cursor-pointer"
                >
                  <span>Submit Application</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
