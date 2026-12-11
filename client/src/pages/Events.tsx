import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Flame,
  Calendar,
  Clock,
  MapPin,
  Music,
  Utensils,
  Ticket,
  QrCode,
  ExternalLink,
  MessageCircle,
  CheckCircle2,
  Mail,
  ArrowLeft,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { events } from "@/lib/events";
import {
  PrivacyPolicyDialog,
  TermsOfServiceDialog,
} from "@/components/LegalModals";

export default function Events() {
  const [, setLocation] = useLocation();
  const [showQrModal, setShowQrModal] = useState(false);
  const [showPosterModal, setShowPosterModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

  const liveEvent = events.find((e) => e.status === "live");

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden w-full max-w-full">
      {/* Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-md border-b border-border shadow-sm text-foreground">
        <div className="container flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors mr-1 sm:mr-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link href="/" className="flex items-center gap-2.5">
              <img
                src="/manus-storage/kailasa-logo-transparent.png"
                alt="Kailasa Trails"
                className="h-12 sm:h-14 w-auto object-contain"
              />
              <div>
                <span className="text-base sm:text-lg font-bold text-foreground tracking-wide block leading-tight">
                  KAILASA
                </span>
                <span className="text-[11px] text-primary font-semibold block">
                  TRAILS EVENTS
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex border-border text-foreground hover:bg-slate-100 text-xs font-semibold"
              onClick={() => setLocation("/#featured")}
            >
              Explore Himalayan Treks
            </Button>
            {liveEvent ? (
              <a
                href={liveEvent.razorpayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all"
              >
                <Ticket className="w-4 h-4" />
                <span>Book Pass · ₹{liveEvent.price}</span>
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-100 border border-rose-300 text-rose-800 font-bold text-xs sm:text-sm">
                <Ticket className="w-4 h-4" />
                <span>Passes Sold Out</span>
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden bg-gradient-to-b from-slate-950 via-orange-950/20 to-slate-950">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="container relative z-10 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/35 text-orange-300 text-xs font-bold uppercase tracking-widest mb-5">
            <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
            Live Community Experiences
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-5">
            Gather Around the{" "}
            <span className="bg-gradient-to-r from-amber-300 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              Campfire
            </span>
          </h1>
          <p className="text-base sm:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed">
            Music, grill sessions, mountain stories, and trekker meetups hosted by
            Kailasa Trails.
          </p>
        </div>
      </section>

      {/* Active Events List */}
      <section className="pb-20 pt-4">
        <div className="container max-w-6xl space-y-12">
          {events.map((event) => {
            const isSoldOut = event.status === "sold-out";
            return (
            <Card
              key={event.id}
              className="bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/25 border border-orange-500/25 rounded-3xl overflow-hidden shadow-2xl p-5 sm:p-8 lg:p-10 text-white"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left: Official Event Poster */}
                <div className="lg:col-span-5">
                  <div
                    className="relative group rounded-2xl overflow-hidden border border-white/15 shadow-2xl cursor-pointer bg-black"
                    onClick={() => setShowPosterModal(true)}
                  >
                    <img
                      src={event.posterImage}
                      alt={`${event.title} Official Poster`}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute top-3 left-3">
                      {isSoldOut ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-600/95 text-white font-extrabold text-xs shadow-lg backdrop-blur-sm uppercase tracking-wider">
                          Sold Out · Housefull
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white font-bold text-xs shadow-lg backdrop-blur-sm">
                          <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                          Bookings Open
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 right-3">
                      <span className="px-3 py-1 rounded-full bg-black/75 border border-white/20 text-white/90 text-xs font-medium backdrop-blur-sm">
                        Tap to enlarge poster
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Details & Instant Booking */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40">
                        {event.collaboration}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white/85 border border-white/15">
                        {event.city}
                      </span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">
                      {event.title}
                    </h2>
                    <p className="text-base sm:text-lg text-amber-300/90 font-medium mb-4">
                      {event.subtitle}
                    </p>

                    {/* Key Logistics Grid */}
                    <div className="grid sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-black/40 border border-white/10 mb-6">
                      <div className="flex items-start gap-3">
                        <Calendar className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
                            Date
                          </p>
                          <p className="text-sm font-bold text-white">
                            {event.dateDisplay}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
                            Time
                          </p>
                          <p className="text-sm font-bold text-white">
                            {event.timeDisplay}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 sm:col-span-2">
                        <MapPin className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">
                            Venue
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {event.venueName} —{" "}
                            <span className="text-white/80 font-normal">
                              {event.venueAddress}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Food & Experience Highlights */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                        <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-3">
                          <Utensils className="w-4 h-4" />
                          Food Included in Pass
                        </h3>
                        <ul className="space-y-2 text-sm text-white/85">
                          {event.foodIncluded.map((item, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                        <h3 className="text-sm font-bold text-orange-300 flex items-center gap-2 mb-3">
                          <Music className="w-4 h-4" />
                          Evening Highlights
                        </h3>
                        <ul className="space-y-2 text-sm text-white/85">
                          {event.highlights.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Sparkles className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Pass Delivery / Sold Out Status Banner */}
                    <div
                      className={`p-4 rounded-2xl flex items-start gap-3 mb-6 border ${
                        isSoldOut
                          ? "bg-rose-500/10 border-rose-400/35"
                          : "bg-emerald-500/10 border-emerald-400/30"
                      }`}
                    >
                      <Mail
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          isSoldOut ? "text-rose-400" : "text-emerald-400"
                        }`}
                      />
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isSoldOut ? "text-rose-100/95" : "text-emerald-100/90"
                        }`}
                      >
                        {event.passDeliveryNote}
                      </p>
                    </div>
                  </div>

                  {/* Pricing & Booking Action Box */}
                  <div
                    className={`p-5 sm:p-6 rounded-2xl border ${
                      isSoldOut
                        ? "bg-gradient-to-r from-rose-950/50 via-slate-900 to-slate-900 border-rose-500/35"
                        : "bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-slate-900 border-amber-400/35"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                      <div>
                        <p
                          className={`text-xs uppercase tracking-wider font-bold mb-1 ${
                            isSoldOut ? "text-rose-300" : "text-amber-300"
                          }`}
                        >
                          Entry Pass Price
                        </p>
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`text-4xl font-extrabold ${
                              isSoldOut ? "text-white/60 line-through" : "text-white"
                            }`}
                          >
                            ₹{event.price}
                          </span>
                          <span className="text-sm text-white/70">
                            / person ({event.priceNote})
                          </span>
                        </div>
                      </div>
                      {isSoldOut ? (
                        <span className="px-3.5 py-1.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-extrabold uppercase tracking-wider">
                          Sold Out · Bookings Closed
                        </span>
                      ) : (
                        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                          Instant Email PDF Pass
                        </span>
                      )}
                    </div>

                    {isSoldOut ? (
                      <div className="space-y-3">
                        <div className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 border border-white/15 text-white/75 font-extrabold text-base cursor-not-allowed select-none">
                          <Ticket className="w-5 h-5 text-rose-400" />
                          Passes Sold Out — No More Open for Bookings
                        </div>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs text-white/65">
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-amber-400" />
                            All slots filled for 13th Dec 2026
                          </span>
                          <a
                            href={`https://wa.me/919440650253?text=${encodeURIComponent(
                              `Hi Kailasa Trails! I saw ${event.title} is sold out — please notify me for your next Campfire Nights edition!`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-4"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Notify Me for Next Event
                          </a>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <a
                            href={event.razorpayUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-base shadow-lg shadow-orange-500/25 transition-all hover:scale-[1.01]"
                          >
                            <Ticket className="w-5 h-5" />
                            Book Entry Pass Now — ₹{event.price}
                            <ExternalLink className="w-4 h-4" />
                          </a>

                          <Button
                            type="button"
                            variant="outline"
                            onClick={() => setShowQrModal(true)}
                            className="border-amber-400/40 bg-white/5 hover:bg-white/10 text-amber-300 font-semibold py-4 px-5 rounded-xl h-auto"
                          >
                            <QrCode className="w-5 h-5 mr-2" />
                            Scan QR to Pay
                          </Button>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs text-white/65">
                          <span className="inline-flex items-center gap-1.5">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            Secured by Razorpay · UPI, GPay, PhonePe &amp; Cards
                          </span>
                          <a
                            href={`https://wa.me/919440650253?text=${encodeURIComponent(
                              `Hi Kailasa Trails! I'd like to enquire / book group passes for ${event.title} on ${event.dateDisplay} at ${event.venueName} (₹${event.price}/pass).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Group Booking / Help on WhatsApp
                          </a>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
            );
          })}

          {/* Group / Trek Promo Cross-Sell */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  Planning a Himalayan Expedition Too?
                </h3>
                <p className="text-sm text-white/70 max-w-xl">
                  Christmas (23–27 Dec) &amp; New Year (29 Dec–2 Jan) batches for{" "}
                  <strong className="text-amber-300">Kedarkantha Trek</strong>{" "}
                  are filling fast — reserve your slot for just ₹500 advance!
                </p>
              </div>
            </div>
            <Button
              onClick={() => setLocation("/trek/kedarkantha-trek")}
              className="w-full md:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3 rounded-xl flex-shrink-0"
            >
              View Kedarkantha Trek
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-white/10 py-12 text-white">
        <div className="container text-center">
          <p className="text-white/60 mb-3 text-sm">
            Questions about Campfire Nights or Himalayan Treks?
          </p>
          <p className="font-semibold text-sm">
            <a
              href="tel:9440650253"
              className="hover:text-primary transition-colors"
            >
              +91 94406 50253
            </a>
            <span className="mx-3 text-white/40">|</span>
            <a
              href="mailto:kailasatrails@gmail.com"
              className="hover:text-primary transition-colors"
            >
              kailasatrails@gmail.com
            </a>
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-xs text-emerald-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>
                Govt. of India MSME Reg:{" "}
                <strong className="font-mono text-white/90">
                  UDYAM-TS-08-0113299
                </strong>
              </span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/25 text-xs text-amber-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Ministry of Tourism NIDHI ID:{" "}
                <strong className="font-mono text-white/90">ETS000274</strong>
              </span>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/50">
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => setShowTermsModal(true)}
              className="hover:text-primary transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <span>•</span>
            <Link
              href="/"
              className="hover:text-primary transition-colors font-medium"
            >
              All Expeditions
            </Link>
          </div>
        </div>
      </footer>

      {/* QR Code Modal for Desktop Scanning */}
      {showQrModal && liveEvent && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowQrModal(false)}
        >
          <div
            className="relative max-w-sm w-full bg-slate-900 border border-amber-400/40 rounded-3xl p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Close QR dialog"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
              Scan &amp; Pay ₹{liveEvent.price}
            </p>
            <h4 className="text-lg font-extrabold text-white mb-4">
              {liveEvent.title} Entry Pass
            </h4>
            <div className="bg-white p-3 rounded-2xl inline-block shadow-lg mb-4">
              <img
                src={liveEvent.qrImage}
                alt={`${liveEvent.title} Razorpay QR Code`}
                className="w-56 h-56 object-contain"
              />
            </div>
            <p className="text-xs text-white/70 mb-4">
              Scan using any camera, GPay, PhonePe, or Paytm. Your PDF Entry Pass
              will be sent straight to your email.
            </p>
            <a
              href={liveEvent.razorpayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm"
            >
              Or Open Razorpay Directly <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* Full Poster Lightbox Modal */}
      {showPosterModal && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowPosterModal(false)}
        >
          <div
            className="relative max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowPosterModal(false)}
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-slate-900 border border-white/25 text-white flex items-center justify-center hover:bg-black"
              aria-label="Close poster view"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src="/manus-storage/campfire-nights-poster.jpg"
              alt="Campfire Nights Poster"
              className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/15"
            />
          </div>
        </div>
      )}

      <PrivacyPolicyDialog
        open={showPrivacyModal}
        onOpenChange={setShowPrivacyModal}
      />
      <TermsOfServiceDialog
        open={showTermsModal}
        onOpenChange={setShowTermsModal}
      />
    </div>
  );
}
