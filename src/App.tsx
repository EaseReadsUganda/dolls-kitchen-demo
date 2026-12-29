import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Flame,
  HeartHandshake,
  Mail,
  Menu as MenuIcon,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { BasilLeaf } from './components/BasilLeaf';
import { BrandWordmark } from './components/BrandWordmark';
import { GuestAvatar } from './components/GuestAvatar';
import {
  buildMailtoHref,
  CATERING_OCCASIONS,
  COMMUNITY_SLIDES,
  CONTACT_EMAIL,
  ENVIRONMENT_ITEMS,
  EnvironmentItem,
  KITCHEN_IMAGES,
  TRADITIONAL_MENU,
} from './data/dollsKitchenData';

function EnvironmentIcon({ icon }: { icon: EnvironmentItem['icon'] }) {
  const cls = 'h-[18px] w-[18px] shrink-0 text-[#731C12]';
  switch (icon) {
    case 'kitchen':
      return <Flame className={cls} strokeWidth={1.7} />;
    case 'catering':
      return <UtensilsCrossed className={cls} strokeWidth={1.7} />;
    case 'delivery':
      return <Car className={cls} strokeWidth={1.7} />;
    case 'community':
      return <HeartHandshake className={cls} strokeWidth={1.7} />;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeEnvId, setActiveEnvId] = useState<string>(ENVIRONMENT_ITEMS[0].id);
  const [communityIndex, setCommunityIndex] = useState(0);

  // Order / Catering enquiry card fields
  const [enquiryName, setEnquiryName] = useState('');
  const [enquiryDate, setEnquiryDate] = useState('');
  const [enquiryPlates, setEnquiryPlates] = useState('');

  const carouselRef = useRef<HTMLDivElement>(null);

  const enquiryMailtoHref = buildMailtoHref(
    "Order / Catering Enquiry — Doll's Kitchen",
    [
      "Hello Dolly Disele & Doll's Kitchen team,",
      '',
      `Name: ${enquiryName.trim() || '(please enter your name)'}`,
      `Occasion / Date: ${enquiryDate.trim() || '(please specify occasion or date)'}`,
      `Guests / Plates: ${enquiryPlates.trim() || '(please specify number of guests or plates)'}`,
      '',
      'Please let me know availability and details. Thank you!',
    ].join('\n')
  );

  const generalEnquiryHref = buildMailtoHref(
    "Order / Catering Enquiry — Doll's Kitchen",
    "Hello Doll's Kitchen team,\n\nI would like to enquire about an order or catering in Gaborone.\n\nThank you!"
  );

  const scrollOccasions = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = Math.max(260, el.clientWidth * 0.7);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const prevCommunitySlide = () => {
    setCommunityIndex((prev) =>
      prev === 0 ? COMMUNITY_SLIDES.length - 1 : prev - 1
    );
  };

  const nextCommunitySlide = () => {
    setCommunityIndex((prev) =>
      prev === COMMUNITY_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const activeEnvItem =
    ENVIRONMENT_ITEMS.find((item) => item.id === activeEnvId) ??
    ENVIRONMENT_ITEMS[0];

  const [primaryHighlight, secondaryHighlight] = COMMUNITY_SLIDES[communityIndex];

  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-[#FDF8F2] text-[#230F0B]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-[#FDF8F2]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-10">
          {/* Desktop Left Links */}
          <nav
            aria-label="Primary left navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#menu"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#230F0B] transition-colors hover:text-[#731C12]"
            >
              Menu
            </a>
            <a
              href="#story"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#230F0B] transition-colors hover:text-[#731C12]"
            >
              Our Story
            </a>
          </nav>

          {/* Left Hairline Divider */}
          <div
            className="mx-6 hidden h-px flex-1 bg-[#230F0B]/20 md:block lg:mx-10"
            aria-hidden="true"
          />

          {/* Center Brand Wordmark */}
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#731C12]"
            aria-label="Doll's Kitchen Home"
          >
            <BrandWordmark className="text-[17px] text-[#731C12] sm:text-xl md:text-2xl" />
          </a>

          {/* Right Hairline Divider */}
          <div
            className="mx-6 hidden h-px flex-1 bg-[#230F0B]/20 md:block lg:mx-10"
            aria-hidden="true"
          />

          {/* Desktop Right Links */}
          <nav
            aria-label="Primary right navigation"
            className="hidden items-center gap-7 md:flex"
          >
            <a
              href="#occasions"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#230F0B] transition-colors hover:text-[#731C12]"
            >
              Catering
            </a>
            <a
              href="#contact"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#230F0B] transition-colors hover:text-[#731C12]"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#230F0B]/15 text-[#230F0B] transition-colors hover:bg-[#F3E9DE] md:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E3D6C9] bg-[#FDF8F2] px-4 py-5 shadow-md sm:px-6 md:hidden">
            <nav className="flex flex-col gap-3.5 text-sm font-medium text-[#230F0B]">
              <a
                href="#menu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#731C12]"
              >
                Menu
              </a>
              <a
                href="#story"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#731C12]"
              >
                Our Story
              </a>
              <a
                href="#occasions"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#731C12]"
              >
                Catering
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[#731C12]"
              >
                Contact
              </a>
              <a
                href={generalEnquiryHref}
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] w-fit items-center justify-center rounded-full bg-[#731C12] px-6 py-2.5 text-sm font-medium text-[#FDF8F2] hover:bg-[#5A140C] whitespace-nowrap"
              >
                Order / Enquire
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-[1160px] px-4 pt-5 pb-10 sm:px-6 sm:pt-9 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Hero Condensed Display Headline */}
            <div className="min-w-0 lg:col-span-8">
              <p className="mb-2 text-xs font-semibold text-[#731C12] sm:text-[13px]">
                Ka Doll&apos;s Kitchen · G-West, by KFC, Gaborone
              </p>
              <h1 className="font-display text-[34px] font-bold tracking-[-0.015em] text-[#230F0B] uppercase leading-[1.0] sm:text-[54px] lg:text-[66px]">
                <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1 sm:gap-x-4">
                  <span>AUTHENTIC TASTE,</span>
                  <span className="inline-block h-[30px] w-[76px] shrink-0 overflow-hidden rounded-full bg-[#E8DFD5] align-middle shadow-xs sm:h-[46px] sm:w-[120px] lg:h-[54px] lg:w-[140px]">
                    <img
                      src={KITCHEN_IMAGES.hospitality}
                      alt="Warm dining hospitality at Doll's Kitchen in Gaborone"
                      className="h-full w-full scale-125 object-cover object-[74%_40%]"
                      referrerPolicy="no-referrer"
                    />
                  </span>
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-2 sm:gap-x-3.5">
                  <span className="inline-flex translate-y-0.5 items-center sm:pl-3">
                    <BasilLeaf className="h-7 w-10 sm:h-11 sm:w-14 lg:h-12 lg:w-16" />
                  </span>
                  <span>TRADITIONAL SOUL.</span>
                </span>
              </h1>
            </div>

            {/* Hero Right Editorial Copy & Primary CTA */}
            <div className="flex flex-col items-start pb-1 text-left lg:col-span-4 lg:items-end lg:text-right">
              <p className="max-w-[290px] text-[13px] leading-[1.58] text-[#5E4D44]">
                Traditional Tswana restaurant and catering in G-West, by KFC,
                Gaborone, Botswana — home-style cooking and catering with heart.
              </p>
              <a
                href={generalEnquiryHref}
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#731C12] px-6 py-2.5 text-[13px] font-medium text-[#FDF8F2] transition-colors duration-150 hover:bg-[#5A140C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731C12] whitespace-nowrap"
              >
                Order / Enquire
              </a>
            </div>
          </div>

          {/* Full-Bleed Rounded Hero Photograph + Order/Catering Enquiry Card */}
          <div className="relative mt-6 sm:mt-9">
            <div className="relative overflow-hidden rounded-[20px] bg-[#E8DFD5] shadow-sm aspect-[16/10] sm:rounded-[26px] sm:aspect-[16/8.6]">
              <img
                src={KITCHEN_IMAGES.interior}
                alt="Doll's Kitchen warm dining space serving traditional Tswana meals in Gaborone"
                className="h-full w-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#230F0B]/30 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Order / Catering Enquiry Card (floating on desktop, cleanly stacked on mobile) */}
            <div className="mt-4 rounded-[18px] border border-[#E3D6C9] bg-[#FDF8F2] p-4 shadow-lg sm:rounded-[20px] sm:p-5 lg:absolute lg:bottom-6 lg:left-6 lg:mt-0 lg:w-[min(620px,calc(100%-3rem))] lg:border-0 lg:shadow-xl">
              <div className="flex items-center gap-3">
                <Calendar
                  className="h-5 w-5 shrink-0 text-[#230F0B] sm:h-6 sm:w-6"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-tight text-[#230F0B] sm:text-[15px]">
                    Order &amp; Catering Enquiry
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5E4D44] sm:text-xs">
                    G-West, by KFC · Gaborone, Botswana
                  </p>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-12">
                <input
                  type="text"
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="min-h-[42px] w-full rounded-xl border border-[#D8C9BC] bg-white px-3 py-2 text-xs text-[#230F0B] placeholder:text-[#8E7D73] focus:border-[#731C12] focus:outline-none lg:col-span-3"
                />
                <input
                  type="text"
                  value={enquiryDate}
                  onChange={(e) => setEnquiryDate(e.target.value)}
                  placeholder="Occasion / date"
                  aria-label="Occasion or date"
                  className="min-h-[42px] w-full rounded-xl border border-[#D8C9BC] bg-white px-3 py-2 text-xs text-[#230F0B] placeholder:text-[#8E7D73] focus:border-[#731C12] focus:outline-none lg:col-span-3"
                />
                <input
                  type="text"
                  value={enquiryPlates}
                  onChange={(e) => setEnquiryPlates(e.target.value)}
                  placeholder="Guests / plates"
                  aria-label="Number of guests or plates"
                  className="min-h-[42px] w-full rounded-xl border border-[#D8C9BC] bg-white px-3 py-2 text-xs text-[#230F0B] placeholder:text-[#8E7D73] focus:border-[#731C12] focus:outline-none lg:col-span-3"
                />
                <a
                  href={enquiryMailtoHref}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#731C12] px-3.5 py-2 text-xs font-semibold text-[#FDF8F2] transition-colors duration-150 hover:bg-[#5A140C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731C12] whitespace-nowrap lg:col-span-3"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Email Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Story & Stats Section */}
        <section
          id="story"
          className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Community Strip & Hospitality Photo */}
            <div className="lg:col-span-4">
              <div>
                <div className="flex items-center">
                  <GuestAvatar initials="DK" bg="#D5A68C" size="sm" variant={0} />
                  <span className="-ml-2 inline-flex">
                    <GuestAvatar initials="BW" bg="#C5937A" size="sm" variant={1} />
                  </span>
                  <span className="-ml-2 inline-flex">
                    <GuestAvatar initials="GW" bg="#B68066" size="sm" variant={2} />
                  </span>
                  <span className="-ml-2 inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#FDF8F2] bg-[#731C12] text-[10px] font-bold text-[#FDF8F2] tabular-nums">
                    5K
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[#731C12]">
                  5K Facebook followers · Gaborone
                </p>
              </div>

              <div className="mt-7 w-full max-w-[300px] overflow-hidden rounded-[20px] bg-[#E8DFD5] shadow-xs aspect-[4/3.6]">
                <img
                  src={KITCHEN_IMAGES.hospitality}
                  alt="Warm table service representing Doll's Kitchen hospitality in Gaborone"
                  className="h-full w-full scale-105 object-cover object-[78%_54%]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right Two-Tone Manifesto, Factual Stats & Email CTA */}
            <div className="min-w-0 lg:col-span-8">
              <h2 className="font-display text-[24px] font-bold tracking-[-0.01em] text-[#230F0B] uppercase leading-[1.15] sm:text-[31px] lg:text-[35px]">
                <span className="text-[#731C12]">KA DOLL&apos;S KITCHEN,</span>{' '}
                OWNED BY <span className="text-[#731C12]">DOLLY DISELE</span> IN
                G-WEST, GABORONE, BRINGS TOGETHER DEDICATED EMPLOYEES,{' '}
                <span className="text-[#731C12]">
                  TRADITIONAL TSWANA CATERING,
                </span>{' '}
                AND{' '}
                <span className="text-[#731C12]">BRANDED DELIVERY CARS</span>{' '}
                SERVING OUR COMMUNITY WITH PRIDE.
              </h2>

              <div className="mt-10 grid max-w-[640px] grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#230F0B]/20">
                <div className="sm:pr-6">
                  <p className="font-display text-3xl font-bold text-[#230F0B] tabular-nums sm:text-4xl">
                    5K
                  </p>
                  <p className="mt-1.5 text-xs text-[#5E4D44] sm:text-[13px]">
                    Facebook followers
                  </p>
                </div>
                <div className="border-t border-[#230F0B]/12 pt-5 sm:border-t-0 sm:px-6 sm:pt-0">
                  <p className="font-display text-3xl font-bold text-[#230F0B] uppercase sm:text-4xl">
                    MAY 2026
                  </p>
                  <p className="mt-1.5 text-xs text-[#5E4D44] sm:text-[13px]">
                    Featured by Absa Bank Botswana
                  </p>
                </div>
                <div className="border-t border-[#230F0B]/12 pt-5 sm:border-t-0 sm:pl-6 sm:pt-0">
                  <p className="font-display text-3xl font-bold text-[#230F0B] uppercase sm:text-4xl">
                    CATERING
                  </p>
                  <p className="mt-1.5 text-xs text-[#5E4D44] sm:text-[13px]">
                    Catering + delivery
                  </p>
                </div>
              </div>

              <a
                href={buildMailtoHref(
                  "Catering & Order Enquiry — Doll's Kitchen",
                  "Hello Dolly Disele & team,\n\nI would like to enquire about Doll's Kitchen catering and delivery services in Gaborone.\n\nThank you!"
                )}
                className="mt-9 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#731C12] px-7 py-2.5 text-[13px] font-medium text-[#FDF8F2] transition-colors duration-150 hover:bg-[#5A140C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#731C12] whitespace-nowrap"
              >
                Enquire via Email
              </a>
            </div>
          </div>
        </section>

        {/* Traditional Tswana Menu Section */}
        <section
          id="menu"
          className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
        >
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Heading + Dish List */}
            <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-[-0.01em] text-[#230F0B] uppercase leading-[1.02] sm:text-4xl lg:text-[42px]">
                  TRADITIONAL
                  <br />
                  TSWANA PLATES.
                </h2>

                <div className="mt-7 divide-y divide-[#230F0B]/10 sm:mt-9">
                  {TRADITIONAL_MENU.map((dish) => (
                    <a
                      key={dish.id}
                      href={buildMailtoHref(
                        `Order Enquiry: ${dish.name} — Doll's Kitchen`,
                        `Hello Doll's Kitchen team,\n\nI would like to enquire about ${dish.name} (${dish.price}).\n\nThank you!`
                      )}
                      className="group flex w-full items-center gap-3.5 rounded-2xl px-2 py-3.5 text-left transition-colors duration-150 hover:bg-[#F3E9DE]/75 focus-visible:outline-2 focus-visible:outline-[#731C12] sm:gap-4 sm:py-4"
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#230F0B]/10 bg-[#E8DFD5] shadow-xs sm:h-14 sm:w-14">
                        {dish.cropMode === 'plate3-left' ? (
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="absolute top-1/2 left-0 h-auto min-h-full w-[212%] max-w-none -translate-y-1/2 transition-transform duration-200 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        ) : dish.cropMode === 'plate3-right' ? (
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="absolute top-1/2 right-0 h-auto min-h-full w-[212%] max-w-none -translate-y-1/2 transition-transform duration-200 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        ) : dish.cropMode === 'plate1-center' ? (
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="h-full w-full scale-125 object-cover object-[42%_50%] transition-transform duration-200 group-hover:scale-130"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <img
                            src={dish.image}
                            alt={dish.name}
                            className="h-full w-full scale-110 object-cover transition-transform duration-200 group-hover:scale-115"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-[#731C12] transition-colors group-hover:text-[#5A140C] sm:text-[15px]">
                          {dish.name}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-[#5E4D44]">
                          {dish.subtitle}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 whitespace-nowrap text-right tabular-nums ${
                          dish.id === 'weekend-plate'
                            ? 'text-sm font-bold text-[#731C12]'
                            : 'text-xs font-medium text-[#5E4D44]'
                        }`}
                      >
                        {dish.price}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Tall Hospitality Photo */}
            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] w-full overflow-hidden rounded-[22px] bg-[#E8DFD5] shadow-sm aspect-[4/4.2] sm:rounded-[24px] lg:min-h-[520px] lg:aspect-auto">
                <img
                  src={KITCHEN_IMAGES.hospitality}
                  alt="Warm restaurant service at Doll's Kitchen in Gaborone"
                  className="h-full w-full object-cover object-[42%_26%]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Our Environment Section */}
        <section
          id="environment"
          className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-9">
            {/* Left Copy + Environment Features (Kitchen, Catering, Delivery, Community) */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-4">
              <p className="max-w-[310px] text-[13px] leading-[1.65] text-[#5E4D44] sm:text-sm">
                From our kitchen in G-West, by KFC to tables across Gaborone,
                Doll&apos;s Kitchen combines traditional Tswana hospitality with
                event catering, branded delivery cars, and a proud local
                community.
              </p>

              <div>
                <div className="space-y-1.5">
                  {ENVIRONMENT_ITEMS.map((feature) => {
                    const isActive = feature.id === activeEnvId;
                    return (
                      <button
                        key={feature.id}
                        type="button"
                        onClick={() => setActiveEnvId(feature.id)}
                        className={`flex min-h-[44px] w-full cursor-pointer items-center gap-3.5 rounded-xl px-3 py-2 text-left transition-colors duration-150 ${
                          isActive
                            ? 'bg-[#F3E9DE] text-[#230F0B]'
                            : 'text-[#230F0B] hover:bg-[#F3E9DE]/60'
                        }`}
                      >
                        <EnvironmentIcon icon={feature.icon} />
                        <span className="text-sm font-semibold">
                          {feature.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Environment Detail */}
                <div className="mt-4 border-t border-[#230F0B]/12 pt-3.5">
                  <p className="text-xs leading-relaxed text-[#5E4D44]">
                    {activeEnvItem.summary}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#731C12]">
                      {activeEnvItem.detail}
                    </span>
                    <a
                      href={buildMailtoHref(
                        `${activeEnvItem.label} Enquiry — Doll's Kitchen`,
                        `Hello Doll's Kitchen team,\n\nI would like to enquire about your ${activeEnvItem.label.toLowerCase()} services in Gaborone.\n\nThank you!`
                      )}
                      className="font-semibold text-[#230F0B] underline decoration-[#731C12]/50 underline-offset-4 transition-colors hover:text-[#731C12] whitespace-nowrap"
                    >
                      Email enquiry
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Portrait Table Photo */}
            <div className="lg:col-span-4">
              <div className="h-full min-h-[320px] w-full overflow-hidden rounded-[22px] bg-[#E8DFD5] shadow-xs aspect-[3/3.5] lg:min-h-[390px] lg:aspect-auto">
                <img
                  src={KITCHEN_IMAGES.interior}
                  alt="Welcoming dining tables in warm daylight for Doll's Kitchen"
                  className="h-full w-full scale-105 object-cover object-[84%_62%]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right Heading + Moody Interior Photo */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-4">
              <h2 className="font-display text-3xl font-bold tracking-[-0.01em] text-[#230F0B] uppercase leading-[1.02] sm:text-4xl lg:pt-1 lg:text-[42px]">
                OUR
                <br />
                ENVIRONMENT
              </h2>

              <div className="w-full overflow-hidden rounded-[20px] bg-[#E8DFD5] shadow-xs aspect-[16/10]">
                <img
                  src={KITCHEN_IMAGES.interior}
                  alt="Warm dining room atmosphere for family and community meals"
                  className="h-full w-full scale-110 object-cover object-[10%_58%] brightness-95 contrast-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Catering Occasions Carousel */}
        <section
          id="occasions"
          className="mx-auto max-w-[1160px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20"
        >
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-[-0.01em] text-[#230F0B] uppercase leading-[1.02] sm:text-4xl lg:text-[42px]">
              CATERING FOR
              <br />
              EVERY OCCASION.
            </h2>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollOccasions('prev')}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#E8DFD5] text-[#5E4D44] transition-colors duration-150 hover:bg-[#DBD0C3] hover:text-[#230F0B] focus-visible:outline-2 focus-visible:outline-[#731C12]"
                aria-label="Scroll catering occasions left"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollOccasions('next')}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#2A120D] text-[#FDF8F2] transition-colors duration-150 hover:bg-[#731C12] focus-visible:outline-2 focus-visible:outline-[#731C12]"
                aria-label="Scroll catering occasions right"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-5"
          >
            {CATERING_OCCASIONS.map((occasion) => (
              <article
                key={occasion.id}
                className="flex w-[250px] shrink-0 snap-start flex-col sm:w-[260px] lg:w-[262px]"
              >
                <div className="relative w-full overflow-hidden rounded-[20px] bg-[#E8DFD5] shadow-xs aspect-[4/4.1]">
                  {occasion.cropMode === 'plate3-right' ? (
                    <img
                      src={occasion.image}
                      alt={occasion.title}
                      className="absolute top-1/2 right-0 h-auto min-h-full w-[205%] max-w-none -translate-y-1/2"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <img
                      src={occasion.image}
                      alt={occasion.title}
                      className="h-full w-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>

                <h3 className="mt-3.5 text-sm font-bold text-[#731C12] sm:text-[15px]">
                  {occasion.title}
                </h3>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-[#5E4D44]">
                  {occasion.description}
                </p>
                <a
                  href={buildMailtoHref(
                    `Catering Enquiry: ${occasion.title} — Doll's Kitchen`,
                    `Hello Dolly Disele & Doll's Kitchen team,\n\nI would like to enquire about ${occasion.title.toLowerCase()} catering in Gaborone.\n\nDate / Occasion:\nEstimated Guests / Plates:\n\nThank you!`
                  )}
                  className="mt-3 inline-flex min-h-[36px] w-fit items-center gap-1.5 text-xs font-semibold text-[#230F0B] underline decoration-[#731C12]/50 underline-offset-4 transition-colors hover:text-[#731C12] whitespace-nowrap"
                >
                  <span>Enquire via Email</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Community & Featured Section Over Photo */}
        <section
          id="community"
          className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
        >
          <h2 className="mb-9 text-center font-display text-3xl font-bold tracking-[-0.01em] text-[#230F0B] uppercase leading-[1.02] sm:text-4xl lg:text-[42px]">
            FEATURED &amp; LOVED
            <br />
            BY OUR COMMUNITY.
          </h2>

          <div className="relative flex min-h-[450px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#230F0B] p-4 shadow-md sm:min-h-[490px] sm:rounded-[28px] sm:p-8 lg:p-10">
            {/* Background Photo */}
            <img
              src={KITCHEN_IMAGES.hospitality}
              alt="Hospitality and community spirit at Doll's Kitchen in Gaborone"
              className="absolute inset-0 h-full w-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A0805]/60 via-[#1A0805]/20 to-[#1A0805]/25"
              aria-hidden="true"
            />

            {/* Two Asymmetric Floating Cream Highlight Cards */}
            <div className="relative z-10 flex flex-1 flex-col justify-between gap-5">
              {/* Top-Left Card */}
              <article className="w-full max-w-[355px] rounded-[20px] bg-[#FDF8F2] p-5 shadow-xl sm:p-7">
                <p className="text-[11px] font-bold tracking-wider text-[#731C12] uppercase">
                  {primaryHighlight.kicker}
                </p>
                <p className="mt-2.5 font-display text-[18px] font-bold text-[#230F0B] uppercase leading-[1.16] sm:text-[21px]">
                  {primaryHighlight.headline}
                </p>
                <p className="mt-4 text-xs font-medium text-[#5E4D44]">
                  {primaryHighlight.caption}
                </p>
              </article>

              {/* Bottom-Right Card */}
              <article className="ml-auto w-full max-w-[345px] rounded-[20px] bg-[#FDF8F2] p-5 shadow-xl sm:p-7 lg:-mt-14">
                <p className="text-[11px] font-bold tracking-wider text-[#731C12] uppercase">
                  {secondaryHighlight.kicker}
                </p>
                <p className="mt-2.5 font-display text-[18px] font-bold text-[#230F0B] uppercase leading-[1.16] sm:text-[21px]">
                  {secondaryHighlight.headline}
                </p>
                <p className="mt-4 text-xs font-medium text-[#5E4D44]">
                  {secondaryHighlight.caption}
                </p>
              </article>
            </div>

            {/* Bottom-Center Navigation Arrows */}
            <div className="relative z-10 mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prevCommunitySlide}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FDF8F2]/65 text-[#230F0B] backdrop-blur-xs transition-colors duration-150 hover:bg-[#FDF8F2] focus-visible:outline-2 focus-visible:outline-[#FDF8F2]"
                aria-label="Previous community highlights"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextCommunitySlide}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FDF8F2] text-[#230F0B] shadow-md transition-colors duration-150 hover:bg-[#F3E9DE] focus-visible:outline-2 focus-visible:outline-[#FDF8F2]"
                aria-label="Next community highlights"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Dark Brown Footer With Giant Wordmark */}
      <footer id="contact" className="mt-8 bg-[#280B07] text-[#F5EAE0]">
        <div className="mx-auto max-w-[1160px] px-4 pt-14 pb-10 sm:px-6 sm:pt-18 lg:px-10">
          {/* Top 3-Column Footer Grid */}
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <BrandWordmark className="text-xl text-[#FDF8F2]" />
              <p className="mt-4 max-w-[270px] text-xs leading-relaxed text-[#C7B4A8]">
                Ka Doll&apos;s Kitchen — Traditional Tswana restaurant and
                catering owned by Dolly Disele. Authentic taste, traditional
                soul.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#FDF8F2]">
                Quick links
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#C7B4A8]">
                <li>
                  <a
                    href="#top"
                    className="transition-colors hover:text-[#FDF8F2]"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#story"
                    className="transition-colors hover:text-[#FDF8F2]"
                  >
                    Our Story
                  </a>
                </li>
                <li>
                  <a
                    href="#menu"
                    className="transition-colors hover:text-[#FDF8F2]"
                  >
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#environment"
                    className="transition-colors hover:text-[#FDF8F2]"
                  >
                    Environment
                  </a>
                </li>
                <li>
                  <a
                    href="#occasions"
                    className="transition-colors hover:text-[#FDF8F2]"
                  >
                    Catering
                  </a>
                </li>
                <li>
                  <a
                    href="#community"
                    className="transition-colors hover:text-[#FDF8F2]"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-[#FDF8F2]">
                Location &amp; Enquiries
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-[#C7B4A8]">
                <li>G-West, by KFC</li>
                <li>Gaborone, Botswana</li>
                <li>
                  <a
                    href={generalEnquiryHref}
                    className="break-all text-[#FDF8F2] underline decoration-[#C7B4A8]/40 underline-offset-4 transition-colors hover:text-[#E5C9B6]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Demo Attribution & Email CTA Row */}
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#FDF8F2]/12 pb-6 sm:flex-row sm:items-center">
            <p className="text-[11px] text-[#B8A296]">
              Demo concept by Logicstac Studio
            </p>

            <a
              href={generalEnquiryHref}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C7B4A8]/40 px-4 py-2 text-xs font-medium text-[#FDF8F2] transition-colors hover:border-[#FDF8F2] hover:bg-[#FDF8F2]/10 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Email Doll&apos;s Kitchen</span>
            </a>
          </div>

          {/* Giant Wordmark + Contact Info Row */}
          <div className="flex flex-col items-start justify-between gap-6 pt-8 lg:flex-row lg:items-end">
            <BrandWordmark className="max-w-full text-[clamp(2rem,7.8vw,6.2rem)] leading-[0.88] text-[#553C36]" />

            <div className="min-w-0 pb-1 lg:shrink-0 lg:text-right">
              <p className="text-xs text-[#C7B4A8]">
                G-West, by KFC · Gaborone, Botswana
              </p>
              <a
                href={generalEnquiryHref}
                className="mt-1.5 block break-all text-base font-medium text-[#FDF8F2] transition-colors hover:text-[#E5C9B6] sm:text-xl"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
