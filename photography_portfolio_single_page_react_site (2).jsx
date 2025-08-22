import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, Instagram, Mail, Phone, MapPin, Filter, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

// —— Quick instructions ——
// 1) Replace NAME, TAGLINE, SUBTAGLINE, and social/contact links below.
// 2) Swap the placeholder images with your own URLs.
// 3) (Optional) Connect the form to Formspree or your backend; see handleSubmit.
// 4) Basic self-tests run in development to catch common mistakes (see useEffect in root component).

const BRAND = "Nandwana Studio";
const NAME = "Nandwana Studio";
const TAGLINE = "Capturing Moments, Creating Memories";
const SUBTAGLINE = "Specializing in Weddings, Portraits & Birthday Events";
const INSTAGRAM = "https://www.instagram.com/nandwanastudio_forever?igsh=aXZtbGdyZDE3dTJm";
const EMAIL = "mailto:pappunandwana@gamil.com"; // If this is a typo, change to your correct email (e.g., gmail.com)
const EMAIL_TEXT = EMAIL.replace(/^mailto:/, "");
const PHONE = "co. 9826117758"; // Update formatting if you want e.g., +91 98261 17758
const LOCATION = "Ukhri Rd, Sheetalpuri Baldev Bagh Jabalpur";

// Sample gallery data — replace image URLs & categories with your real work
const SAMPLE_PHOTOS = [
  {
    url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1640&auto=format&fit=crop",
    title: "Sunrise Bride",
    category: "Weddings",
    w: 3,
    h: 2,
  },
  {
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1640&auto=format&fit=crop",
    title: "Studio Portrait",
    category: "Portraits",
    w: 2,
    h: 3,
  },
  {
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1640&auto=format&fit=crop",
    title: "Golden Dunes",
    category: "Landscape",
    w: 3,
    h: 2,
  },
  {
    url: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=1640&auto=format&fit=crop",
    title: "City at Night",
    category: "Street",
    w: 3,
    h: 2,
  },
  {
    url: "https://images.unsplash.com/photo-1504198266285-165a3c32a83b?q=80&w=1640&auto=format&fit=crop",
    title: "First Dance",
    category: "Weddings",
    w: 2,
    h: 3,
  },
  {
    url: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1640&auto=format&fit=crop",
    title: "Moody Portrait",
    category: "Portraits",
    w: 3,
    h: 2,
  },
  {
    url: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?q=80&w=1640&auto=format&fit=crop",
    title: "Forest Mist",
    category: "Landscape",
    w: 3,
    h: 2,
  },
  {
    url: "https://images.unsplash.com/photo-1491555103944-7c647fd857e6?q=80&w=1640&auto=format&fit=crop",
    title: "Crosswalk",
    category: "Street",
    w: 2,
    h: 3,
  },
];

// Pure helper (used by hook + tests)
function computeCategories(photos) {
  const all = Array.from(new Set(photos.map((p) => p.category)));
  return ["All", ...all];
}

function useCategories(photos) {
  return useMemo(() => computeCategories(photos), [photos]);
}

function Nav() {
  return (
    <div className="fixed top-0 inset-x-0 z-40 backdrop-blur bg-white/60 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 font-semibold">
          <Camera className="h-6 w-6" />
          <span className="tracking-tight">{BRAND}</span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <a href="#portfolio" className="hover:underline">Portfolio</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
            <Instagram className="h-5 w-5" />
            <span className="sr-only">Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=2000&auto=format&fit=crop"
        alt="Hero"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-white">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-6xl font-bold tracking-tight drop-shadow"
        >
          {NAME}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-4 text-lg sm:text-xl max-w-2xl text-white/90"
        >
          {TAGLINE}
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-2 text-base sm:text-lg max-w-2xl text-white/80"
        >
          {SUBTAGLINE}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Button asChild className="rounded-2xl px-6 py-6 text-base">
            <a href="#portfolio" className="inline-flex items-center gap-2">
              <Sparkles className="h-5 w-5" />View Portfolio
            </a>
          </Button>
          <Button variant="outline" asChild className="rounded-2xl px-6 py-6 text-base bg-white/90">
            <a href="#contact">Book a Session</a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function Portfolio({ photos }) {
  const categories = useCategories(photos);
  const [active, setActive] = useState("All");
  const filtered = useMemo(
    () => (active === "All" ? photos : photos.filter((p) => p.category === active)),
    [active, photos]
  );

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Portfolio</h2>
            <p className="text-gray-600">A curated selection of recent work.</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="px-3 py-1"><Filter className="h-4 w-4 mr-1" />Filter</Badge>
            {categories.map((c) => (
              <Button
                key={c}
                variant={active === c ? "default" : "outline"}
                onClick={() => setActive(c)}
                className="rounded-full h-9"
              >
                {c}
              </Button>
            ))}
          </div>
        </div>

        {/* Masonry-like grid using CSS column trick */}
        <div className="[column-fill:_balance] columns-1 sm:columns-2 lg:columns-3 gap-4">
          {filtered.map((p, i) => (
            <Card key={i} className="mb-4 break-inside-avoid rounded-2xl overflow-hidden shadow-sm">
              <CardContent className="p-0">
                <img src={p.url} alt={p.title} className="w-full h-auto object-cover" />
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{p.title}</h3>
                    <p className="text-xs text-gray-500">{p.category}</p>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm underline"
                  >
                    View full
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <img
            src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=1640&auto=format&fit=crop"
            alt="Photographer portrait"
            className="rounded-2xl shadow-sm"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight mb-4">About Me</h2>
          <p className="text-gray-600 leading-relaxed">
            I'm a photographer based in {LOCATION}. I specialize in natural-light portraits, weddings,
            and editorial stories. My approach is relaxed and documentary-led — focusing on genuine
            moments over stiff poses.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Portraits", "Weddings", "Lifestyle", "Editorial", "Street", "Landscape"].map((chip) => (
              <Badge key={chip} variant="secondary" className="rounded-full px-3 py-1">{chip}</Badge>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-gray-700">
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {LOCATION}</span>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 underline">
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("idle");

  function handleSubmit(e) {
    e.preventDefault();
    // Simple approach: open mail client pre-filled. For a real form, connect Formspree or an API.
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name");
    const email = fd.get("email");
    const message = fd.get("message");
    const subject = encodeURIComponent(`New inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `${EMAIL}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-semibold tracking-tight mb-2">Let's Work Together</h2>
        <p className="text-gray-600 mb-8">Tell me about your project or event — I usually reply within a day.</p>

        <div className="grid md:grid-cols-5 gap-8">
          <Card className="md:col-span-3 rounded-2xl">
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <Input name="name" placeholder="Your full name" required className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input name="email" type="email" placeholder="you@example.com" required className="mt-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Message</label>
                  <Textarea name="message" placeholder="What are you looking to shoot?" rows={6} required className="mt-1" />
                </div>
                <div className="flex items-center gap-3">
                  <Button type="submit" className="rounded-2xl px-6">Send</Button>
                  {status === "sent" && <span className="text-sm text-green-600">Opening your email app…</span>}
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="md:col-span-2 space-y-4">
            <Card className="rounded-2xl">
              <CardContent className="p-5 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5" />
                  <a className="underline" href={EMAIL}>{EMAIL_TEXT}</a>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <Phone className="h-5 w-5" />
                  <span>{PHONE}</span>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <MapPin className="h-5 w-5" />
                  <span>{LOCATION}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-2xl">
              <CardContent className="p-5 text-sm">
                <p className="font-medium mb-1">Availability</p>
                <p className="text-gray-600">Bookings open for the next 3 months. Weekends fill fast — reserve early.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
        <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#home" className="underline">Back to top</a>
          <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2">
            <Instagram className="h-4 w-4" /> Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function PhotographyPortfolio() {
  // Basic runtime tests (non-intrusive). They log to the console to help catch common mistakes.
  useEffect(() => {
    try {
      const cats = computeCategories(SAMPLE_PHOTOS);
      console.assert(Array.isArray(cats) && cats[0] === "All", "[TEST] Categories should start with 'All'.");
      console.assert(EMAIL.startsWith("mailto:"), "[TEST] EMAIL must start with 'mailto:'.");
      console.assert(/https?:\/\//.test(INSTAGRAM), "[TEST] INSTAGRAM should be a full URL.");
      console.assert(/\d/.test(PHONE), "[TEST] PHONE should include digits.");
      // DOM checks after paint
      setTimeout(() => {
        console.assert(!!document.querySelector('a[href="#portfolio"]'), "[TEST] Nav link '#portfolio' exists.");
        console.assert(!!document.querySelector('a[href="#about"]'), "[TEST] Nav link '#about' exists.");
        console.assert(!!document.querySelector('a[href="#contact"]'), "[TEST] Nav link '#contact' exists.");
      }, 0);
    } catch (err) {
      console.warn("[TEST] Skipping tests due to environment:", err);
    }
  }, []);

  return (
    <div className="font-sans text-gray-900">
      <Nav />
      <main className="pt-16">
        <Hero />
        <Portfolio photos={SAMPLE_PHOTOS} />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
