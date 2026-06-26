import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Search, MessageCircle, Menu, X, Star, MapPin, Phone, Mail, Instagram,
  Facebook, ChevronLeft, ChevronRight, ShieldCheck, Award, Sparkles, Quote,
  Plus, Store, Navigation,
} from "lucide-react";
import shop1 from "@/assets/shop-1.png";
import shop2 from "@/assets/shop-2.png";
import shop3 from "@/assets/shop-3.png";
import pSteelDinner from "@/assets/products/steel-dinner-set.jpg";
import pBrassLota from "@/assets/products/brass-lota.jpg";
import pCopperBottle from "@/assets/products/copper-bottle.jpg";
import pStorageJars from "@/assets/products/storage-jars.jpg";
import pSteelFlask from "@/assets/products/steel-flask.jpg";
import pSteelKadhai from "@/assets/products/steel-kadhai.jpg";
import pBrassPooja from "@/assets/products/brass-pooja.jpg";
import pSteelTiffin from "@/assets/products/steel-tiffin.jpg";
import pCopperJug from "@/assets/products/copper-jug-set.jpg";
import pPlasticBuckets from "@/assets/products/plastic-buckets.jpg";
import pKitchenTools from "@/assets/products/kitchen-tools.jpg";
import pGlassBottle from "@/assets/products/glass-bottle.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bajaj Light & Glass Store — Premium Kitchenware in Hajipur" },
      { name: "description", content: "Explore our collection of stainless steel, brass, copper utensils, water bottles, storage & kitchen accessories. Visit our store in Hajipur or enquire on WhatsApp." },
      { property: "og:title", content: "Bajaj Light & Glass Store" },
      { property: "og:description", content: "Premium Stainless Steel, Brass, Copper & Household Products. Visit our store in Hajipur, Bihar." },
      { property: "og:image", content: shop1 },
      { name: "twitter:image", content: shop1 },
    ],
  }),
  component: Index,
});

const WHATSAPP = "919060436992";
const waLink = (msg = "Hello! I'd like to enquire about your products at Bajaj Light & Glass Store.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const SHOP_ADDRESS = "Bajaj Light & Glass Store, P638+5XG, Station Road, Hajipur, Bihar 844101, India";
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(SHOP_ADDRESS)}&output=embed`;
const MAP_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SHOP_ADDRESS)}`;

const CATEGORIES = [
  { name: "Stainless Steel", icon: "🍽️", desc: "Dinnerware, kadhai & tiffins" },
  { name: "Brass", icon: "🪔", desc: "Traditional brass utensils" },
  { name: "Copper", icon: "🫖", desc: "Pure copper bottles & ware" },
  { name: "Plastic Household", icon: "🧴", desc: "Everyday household essentials" },
  { name: "Kitchen Accessories", icon: "🍴", desc: "Tools & gadgets" },
  { name: "Water Bottles", icon: "💧", desc: "Insulated & glass bottles" },
  { name: "Storage Containers", icon: "🥫", desc: "Airtight jars & sets" },
];

const PRODUCTS = [
  { name: "Premium Steel Dinner Set", desc: "Mirror-finish stainless steel plates, bowls & glasses.", cat: "Stainless Steel", img: pSteelDinner, badge: "Bestseller" },
  { name: "Brass Traditional Lota", desc: "Hand-finished brass lota for daily & ritual use.", cat: "Brass", img: pBrassLota, badge: "Heritage" },
  { name: "Pure Copper Water Bottle", desc: "100% pure copper bottle for healthy hydration.", cat: "Copper", img: pCopperBottle, badge: "Healthy" },
  { name: "Airtight Storage Jar Set", desc: "Crystal-clear airtight jars for grains & spices.", cat: "Storage Containers", img: pStorageJars, badge: "New" },
  { name: "Insulated Steel Flask 1L", desc: "Double-wall vacuum flask, keeps hot/cold 24 hrs.", cat: "Water Bottles", img: pSteelFlask, badge: "Trending" },
  { name: "Tri-Ply Steel Kadhai", desc: "Premium tri-ply kadhai for everyday cooking.", cat: "Stainless Steel", img: pSteelKadhai, badge: "Premium" },
  { name: "Brass Pooja Thali Set", desc: "Complete brass pooja thali set for festivals.", cat: "Brass", img: pBrassPooja, badge: "Festive" },
  { name: "Steel Tiffin 3-Tier", desc: "Leak-proof 3-tier steel tiffin for lunch on the go.", cat: "Stainless Steel", img: pSteelTiffin, badge: "Popular" },
  { name: "Copper Jug & Glass Set", desc: "Hammered copper jug with matching copper glasses.", cat: "Copper", img: pCopperJug, badge: "Classic" },
  { name: "Household Plastic Bucket Set", desc: "Durable BPA-free buckets & mugs for daily use.", cat: "Plastic Household", img: pPlasticBuckets, badge: "Essential" },
  { name: "Kitchen Tool Combo", desc: "Spatulas, ladles & cutters — premium quality.", cat: "Kitchen Accessories", img: pKitchenTools, badge: "Handy" },
  { name: "Glass Water Bottle 1L", desc: "Borosilicate glass bottle with sleeve & lid.", cat: "Water Bottles", img: pGlassBottle, badge: "Eco" },
];

const CATEGORY_FILTERS = ["All", ...CATEGORIES.map(c => c.name)];

const GALLERY = [
  { src: shop1, label: "Our Storefront & Counter", tag: "Storefront" },
  { src: shop3, label: "Bottles, Jars & Containers", tag: "Storage" },
  { src: shop2, label: "Steel, Brass & Accessories", tag: "Utensils" },
  { src: shop1, label: "Premium Kitchenware Display", tag: "Display" },
  { src: shop3, label: "Wide Storage Collection", tag: "Containers" },
  { src: shop2, label: "Inside the Store", tag: "Interior" },
];

const REVIEWS = [
  { name: "Rohit Sharma", text: "Best kitchenware shop in the area. Great quality steel and very fair prices. Owner is honest and helpful.", rating: 5 },
  { name: "Anita Verma", text: "Bought a full brass pooja set for our new home. Authentic, heavy and beautiful. Highly recommended.", rating: 5 },
  { name: "Sunil Gupta", text: "Wide variety of bottles and storage containers. One-stop shop for the kitchen — saved me a lot of time.", rating: 5 },
];

function Index() {
  const [navOpen, setNavOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState<string>("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return PRODUCTS.filter(p => {
      const matchCat = activeCat === "All" || p.cat === activeCat;
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, activeCat]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? null : (i + 1) % GALLERY.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? null : (i - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top announcement */}
      <div className="blue-gradient text-primary-foreground text-xs sm:text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between gap-4">
          <span className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5 text-gold" /> 5000+ Kitchen &amp; Household Products · Visit our store in Hajipur</span>
          <a href={waLink()} className="hidden sm:inline-flex items-center gap-1 hover:text-gold transition">
            <Phone className="h-3.5 w-3.5" /> +91 90604 36992
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-xl border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center gap-3 sm:gap-6">
          <a href="#home" className="flex items-center gap-2 shrink-0">
            <div className="h-10 w-10 rounded-xl gold-gradient grid place-items-center text-charcoal font-bold shadow-gold-glow">B</div>
            <div className="leading-tight">
              <div className="font-semibold text-sm sm:text-base">Bajaj Light & Glass</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground tracking-wider uppercase">Kitchen · Home · Essentials</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 ml-6 text-sm">
            <a href="#categories" className="hover:text-accent transition">Categories</a>
            <a href="#products" className="hover:text-accent transition">Products</a>
            <a href="#gallery" className="hover:text-accent transition">Gallery</a>
            <a href="#visit" className="hover:text-accent transition">Visit</a>
            <a href="#about" className="hover:text-accent transition">About</a>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
          </nav>

          <div className="flex-1 hidden md:flex items-center max-w-sm ml-auto">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search steel, brass, bottles…"
                className="w-full pl-9 pr-3 py-2 rounded-full bg-muted text-sm border border-transparent focus:outline-none focus:border-primary focus:bg-card transition"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 ml-auto md:ml-0">
            <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-full border border-border hover:bg-muted text-sm font-medium transition">
              <Navigation className="h-4 w-4" /> Directions
            </a>
            <a href={waLink()} className="inline-flex items-center gap-2 ml-1 px-4 py-2 rounded-full bg-[oklch(0.6_0.18_145)] text-white text-sm font-medium hover:opacity-90 transition shadow-card-soft">
              <MessageCircle className="h-4 w-4" /> <span className="hidden sm:inline">Enquire on WhatsApp</span><span className="sm:hidden">WhatsApp</span>
            </a>
            <button onClick={() => setNavOpen(v => !v)} className="lg:hidden h-10 w-10 grid place-items-center rounded-full hover:bg-muted">
              {navOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {navOpen && (
          <div className="lg:hidden border-t border-border bg-card">
            <nav className="flex flex-col px-4 py-3 gap-1 text-sm">
              {["Categories","Products","Gallery","Visit","About","Contact"].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setNavOpen(false)} className="py-2 hover:text-accent">{l}</a>
              ))}
              <div className="relative mt-2">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search products…" className="w-full pl-9 pr-3 py-2 rounded-full bg-muted text-sm" />
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={shop1} alt="Inside Bajaj Light & Glass Store" className="h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28 lg:py-36 text-primary-foreground">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur text-xs sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> 5000+ Kitchen &amp; Household Products Available
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.05]">
              Premium <span className="bg-clip-text text-transparent gold-gradient">Kitchenware</span> Showcase
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/85 max-w-xl">
              Visit our store to explore our complete collection. This website showcases only a small sample of our inventory — Stainless Steel, Brass, Copper, Bottles, Storage &amp; more await you in person.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#products" className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-gradient text-charcoal font-semibold shadow-gold-glow hover:scale-[1.02] transition">
                Explore Collection <ChevronRight className="h-4 w-4" />
              </a>
              <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/30 backdrop-blur hover:bg-white/20 transition font-medium">
                <Navigation className="h-4 w-4" /> Get Directions
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                { k: "5000+", v: "Products in store" },
                { k: "10k+", v: "Happy Customers" },
                { k: "5★", v: "Local Rated" },
              ].map(s => (
                <div key={s.v} className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur p-3 text-center">
                  <div className="text-xl sm:text-2xl font-bold text-gold">{s.k}</div>
                  <div className="text-[11px] sm:text-xs text-white/80">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { Icon: ShieldCheck, t: "Quality Assured", s: "Genuine brands" },
            { Icon: Store, t: "Available In-Store", s: "Visit & explore" },
            { Icon: Award, t: "Trusted Store", s: "Locally loved" },
            { Icon: MessageCircle, t: "WhatsApp Enquiry", s: "Reply in minutes" },
          ].map(({Icon,t,s}) => (
            <div key={t} className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-muted grid place-items-center text-primary"><Icon className="h-5 w-5" /></div>
              <div>
                <div className="text-sm font-semibold">{t}</div>
                <div className="text-xs text-muted-foreground">{s}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <SectionHead eyebrow="Our Collection" title="Browse by category" subtitle="From traditional brass to modern storage — built for Indian kitchens." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-10">
          {CATEGORIES.map((c, i) => (
            <button key={c.name} onClick={() => { setActiveCat(c.name); document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }); }} className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left hover:shadow-elegant hover:-translate-y-1 transition-all duration-300">
              <div className="absolute -top-10 -right-10 h-24 w-24 rounded-full gold-gradient opacity-0 group-hover:opacity-20 transition" />
              <div className="text-3xl">{c.icon}</div>
              <div className="mt-3 font-semibold">{c.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{c.desc}</div>
              <div className="mt-4 text-xs text-accent inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">View products <ChevronRight className="h-3 w-3" /></div>
              {i === 0 && <span className="absolute top-3 right-3 text-[10px] px-2 py-0.5 rounded-full gold-gradient text-charcoal font-semibold">Popular</span>}
            </button>
          ))}
        </div>
      </section>

      {/* Product Gallery */}
      <section id="products" className="bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <SectionHead eyebrow="Catalogue Preview" title="A glimpse of our collection" subtitle="These are just representative pieces from our 5000+ in-store range. Many more designs, sizes & finishes are available — visit us in Hajipur or enquire on WhatsApp." />
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORY_FILTERS.map(c => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition ${activeCat === c ? "bg-primary text-primary-foreground border-primary shadow-card-soft" : "bg-card border-border hover:border-primary/40 hover:text-primary"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8">
            {filtered.map(p => (
              <ProductCard key={p.name} p={p} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground mt-10">No products match your search. Try a different category or term.</p>
          )}
        </div>
      </section>

      {/* Most Loved — horizontal scroll */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <SectionHead eyebrow="Most Loved" title="Customer favourites" subtitle="Swipe through some of our most-loved pieces." />
        <div className="mt-10 -mx-4 px-4 flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory">
          {PRODUCTS.slice(0, 8).map(p => (
            <div key={p.name} className="snap-start shrink-0 w-[220px] sm:w-[260px]">
              <ProductCard p={p} compact />
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="relative bg-card border-y border-border overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: "radial-gradient(var(--primary) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <SectionHead eyebrow="Store Gallery" title="Step inside our store" subtitle="Real photos from inside Bajaj Light & Glass Store — tap any image to view full size." />
          <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-5 [column-fill:_balance]">
            {GALLERY.map((g, i) => {
              const ratio = i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[4/3]" : "aspect-square";
              return (
                <button
                  key={i}
                  onClick={() => setLightbox(i)}
                  className={`group relative block w-full mb-4 sm:mb-5 break-inside-avoid overflow-hidden rounded-2xl shadow-card-soft hover:shadow-elegant transition-all duration-500 ${ratio}`}
                >
                  <img src={g.src} alt={g.label} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent opacity-60 group-hover:opacity-100 transition" />
                  <span className="absolute top-3 left-3 text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-white/90 backdrop-blur text-charcoal font-semibold">{g.tag}</span>
                  <span className="absolute top-3 right-3 h-9 w-9 grid place-items-center rounded-full bg-white/90 backdrop-blur text-charcoal opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition"><Plus className="h-4 w-4" /></span>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-left text-primary-foreground">
                    <div className="text-sm sm:text-base font-semibold leading-tight">{g.label}</div>
                    <div className="mt-1 text-[11px] text-white/80">Bajaj Light & Glass Store · Hajipur</div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <a href="#visit" className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-gradient text-charcoal font-semibold shadow-gold-glow hover:scale-[1.02] transition">
              Visit Our Store <ChevronRight className="h-4 w-4" />
            </a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[oklch(0.6_0.18_145)] text-white font-medium hover:opacity-90 transition">
              <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Visit Our Store */}
      <section id="visit" className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <SectionHead eyebrow="Visit Our Store" title="Come see the collection in person" subtitle="Touch, feel and compare every piece. Our team is happy to help you choose what's right for your home." />
        <div className="grid lg:grid-cols-2 gap-8 mt-12 items-stretch">
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <img src={shop1} alt="Storefront of Bajaj Light & Glass Store" loading="lazy" className="rounded-2xl aspect-[3/4] object-cover shadow-elegant col-span-2 sm:col-span-1 sm:row-span-2 sm:h-full" />
            <img src={shop2} alt="Steel and brass display" loading="lazy" className="rounded-2xl aspect-square object-cover shadow-card-soft" />
            <img src={shop3} alt="Bottles and storage display" loading="lazy" className="rounded-2xl aspect-square object-cover shadow-card-soft" />
          </div>
          <div className="flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold w-fit">
              <Store className="h-3.5 w-3.5" /> Available In Store
            </div>
            <h3 className="mt-4 text-2xl sm:text-3xl font-bold">Bajaj Light & Glass Store</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Step into our store at Station Road, Hajipur, and explore our entire collection of premium kitchenware. From traditional brass to modern storage — everything you see online (and much more) is waiting for you in person.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex items-start gap-3"><MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" /><span>P638+5XG, Station Road, Hajipur, Bihar 844101, India</span></div>
              <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-accent shrink-0" /><a href="tel:+919060436992" className="hover:text-primary">+91 90604 36992</a></div>
              <div className="flex items-center gap-3"><MessageCircle className="h-5 w-5 text-accent shrink-0" /><a href={waLink()} className="hover:text-primary">Enquire on WhatsApp</a></div>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-gradient text-charcoal font-semibold shadow-gold-glow hover:scale-[1.02] transition">
                <Navigation className="h-4 w-4" /> Get Directions
              </a>
              <a href={waLink()} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[oklch(0.6_0.18_145)] text-white font-medium hover:opacity-90 transition">
                <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src={shop2} alt="Inside the store" className="rounded-2xl aspect-[3/4] object-cover shadow-elegant" loading="lazy" />
              <div className="space-y-4 pt-10">
                <img src={shop3} alt="Product shelves" className="rounded-2xl aspect-square object-cover shadow-card-soft" loading="lazy" />
                <img src={shop1} alt="Storefront" className="rounded-2xl aspect-square object-cover shadow-card-soft" loading="lazy" />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden sm:flex items-center gap-3 px-4 py-3 rounded-2xl bg-card border border-border shadow-elegant">
              <div className="h-12 w-12 rounded-xl gold-gradient grid place-items-center text-charcoal font-bold">B</div>
              <div>
                <div className="text-sm font-semibold">Family Owned</div>
                <div className="text-xs text-muted-foreground">Trusted by generations</div>
              </div>
            </div>
          </div>
          <div>
            <span className="text-xs tracking-[0.2em] uppercase text-accent font-semibold">About Us</span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">A trusted home for quality kitchenware.</h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Bajaj Light & Glass Store is a beloved local destination for premium stainless steel, brass and copper utensils, water bottles, storage containers and everyday household essentials. From traditional brass lotas to modern insulated flasks, every product is chosen with care — so your kitchen always feels complete.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We pride ourselves on genuine brands and the kind of personal service only a family-run shop can offer. Visit us at Station Road, Hajipur, or ping us on WhatsApp — we'll help you find exactly what you're looking for.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { k: "1000+", v: "Quality SKUs" },
                { k: "Years", v: "of trusted service" },
                { k: "Genuine", v: "Brand sourcing" },
                { k: "Personal", v: "Customer care" },
              ].map(s => (
                <div key={s.v} className="p-4 rounded-2xl border border-border bg-card">
                  <div className="text-xl font-bold text-primary">{s.k}</div>
                  <div className="text-xs text-muted-foreground">{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-muted/50 border-y border-border">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
          <SectionHead eyebrow="Why Choose Us" title="The Bajaj difference" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
            {[
              { t: "Trusted Local Store", d: "Years of community trust" },
              { t: "Wide Collection", d: "Steel, brass, copper & more" },
              { t: "Honest Pricing", d: "Fair, no-haggle prices in store" },
              { t: "Premium Quality", d: "Hand-picked genuine goods" },
              { t: "Great Service", d: "Personal, friendly help" },
            ].map((f, i) => (
              <div key={f.t} className="rounded-2xl bg-card border border-border p-5 hover:shadow-elegant hover:-translate-y-1 transition">
                <div className="h-10 w-10 rounded-xl blue-gradient text-primary-foreground grid place-items-center font-bold">{i+1}</div>
                <div className="mt-4 font-semibold">{f.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <SectionHead eyebrow="Customer Reviews" title="Loved by our customers" />
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {REVIEWS.map(r => (
            <div key={r.name} className="relative rounded-2xl bg-card border border-border p-6 shadow-card-soft">
              <Quote className="absolute top-4 right-4 h-8 w-8 text-accent/20" />
              <div className="flex gap-1 text-gold">
                {Array.from({length:r.rating}).map((_,i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">"{r.text}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gold-gradient grid place-items-center text-charcoal font-bold">{r.name[0]}</div>
                <div>
                  <div className="text-sm font-semibold">{r.name}</div>
                  <div className="text-xs text-muted-foreground">Verified customer</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden">
        <div className="absolute inset-0 blue-gradient" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 text-primary-foreground">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs tracking-[0.2em] uppercase text-gold font-semibold">Contact</span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">Visit our store or message us on WhatsApp.</h2>
              <p className="mt-4 text-white/80 max-w-lg">We'd love to help you find the perfect kitchenware. Drop into our Hajipur store, or reach out on WhatsApp — we usually reply within minutes.</p>
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3"><div className="h-11 w-11 rounded-xl bg-white/10 grid place-items-center"><MessageCircle className="h-5 w-5 text-gold"/></div>
                  <div><div className="text-xs text-white/70">WhatsApp</div><a href={waLink()} className="font-semibold hover:text-gold">+91 90604 36992</a></div></div>
                <div className="flex items-center gap-3"><div className="h-11 w-11 rounded-xl bg-white/10 grid place-items-center"><Phone className="h-5 w-5 text-gold"/></div>
                  <div><div className="text-xs text-white/70">Call</div><a href="tel:+919060436992" className="font-semibold hover:text-gold">+91 90604 36992</a></div></div>
                <div className="flex items-start gap-3"><div className="h-11 w-11 rounded-xl bg-white/10 grid place-items-center shrink-0"><MapPin className="h-5 w-5 text-gold"/></div>
                  <div><div className="text-xs text-white/70">Store Address</div><div className="font-semibold leading-snug">Bajaj Light & Glass Store<br/>P638+5XG, Station Road,<br/>Hajipur, Bihar 844101, India</div></div></div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAP_DIRECTIONS} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-gradient text-charcoal font-semibold shadow-gold-glow hover:scale-[1.02] transition">
                  <Navigation className="h-4 w-4" /> Get Directions
                </a>
                <a href={waLink()} className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 border border-white/30 backdrop-blur hover:bg-white/20 font-medium transition">
                  <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
                </a>
              </div>
            </div>
            <a
              href={MAP_DIRECTIONS}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Bajaj Light & Glass Store in Google Maps"
              className="group relative block rounded-3xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur shadow-elegant aspect-[4/3]"
            >
              <iframe
                title="Bajaj Light & Glass Store, Station Road, Hajipur"
                src={MAP_EMBED}
                className="w-full h-full pointer-events-none"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 rounded-full gold-gradient text-charcoal text-sm font-semibold shadow-gold-glow group-hover:scale-105 transition">
                <Navigation className="h-4 w-4" /> Open in Google Maps
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal text-white/80">
        <div className="mx-auto max-w-7xl px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl gold-gradient grid place-items-center text-charcoal font-bold">B</div>
              <div className="font-semibold text-white">Bajaj Light & Glass Store</div>
            </div>
            <p className="mt-4 text-sm">Premium kitchenware, household essentials and trusted service — all under one roof.</p>
            <div className="mt-5 flex gap-3">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a key={i} href={i === 2 ? waLink() : "#"} className="h-9 w-9 grid place-items-center rounded-full bg-white/10 hover:bg-gold hover:text-charcoal transition"><Icon className="h-4 w-4" /></a>
              ))}
            </div>
          </div>
          <div>
            <div className="text-white font-semibold mb-4">Categories</div>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(0,6).map(c => <li key={c.name}><a href="#categories" className="hover:text-gold">{c.name}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-4">Quick Links</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-gold">About</a></li>
              <li><a href="#gallery" className="hover:text-gold">Gallery</a></li>
              <li><a href="#products" className="hover:text-gold">Products</a></li>
              <li><a href="#contact" className="hover:text-gold">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="text-white font-semibold mb-4">Get in touch</div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold"/> +91 90604 36992</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold"/> hello@bajajstore.in</li>
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-gold mt-0.5"/> Bajaj Light & Glass Store</li>
            </ul>
            <a href={waLink()} className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[oklch(0.6_0.18_145)] text-white text-sm font-medium hover:opacity-90 transition">
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto max-w-7xl px-4 py-5 text-xs flex flex-col sm:flex-row items-center justify-between gap-2">
            <div>© {new Date().getFullYear()} Bajaj Light & Glass Store. All rights reserved.</div>
            <div>Made with care for our customers.</div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={waLink()}
        aria-label="Enquire on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 pl-3 pr-4 py-3 rounded-full bg-[oklch(0.6_0.18_145)] text-white shadow-gold-glow hover:scale-105 transition font-medium"
      >
        <span className="relative h-9 w-9 grid place-items-center rounded-full bg-white/15">
          <MessageCircle className="h-5 w-5" />
          <span className="absolute inset-0 rounded-full bg-[oklch(0.6_0.18_145)] animate-ping opacity-40" />
        </span>
        <span className="hidden sm:inline text-sm">Enquire on WhatsApp</span>
      </a>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[60] bg-charcoal/95 backdrop-blur grid place-items-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={() => setLightbox(null)}><X className="h-5 w-5" /></button>
          <button className="absolute left-4 top-1/2 -translate-y-1/2 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e)=>{e.stopPropagation(); setLightbox((i)=> i===null?null:(i-1+GALLERY.length)%GALLERY.length)}}><ChevronLeft className="h-6 w-6"/></button>
          <button className="absolute right-4 top-1/2 -translate-y-1/2 h-12 w-12 grid place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e)=>{e.stopPropagation(); setLightbox((i)=> i===null?null:(i+1)%GALLERY.length)}}><ChevronRight className="h-6 w-6"/></button>
          <figure className="max-w-5xl w-full" onClick={(e)=>e.stopPropagation()}>
            <img src={GALLERY[lightbox].src} alt={GALLERY[lightbox].label} className="w-full max-h-[80vh] object-contain rounded-2xl" />
            <figcaption className="mt-3 text-center text-white/80 text-sm">{GALLERY[lightbox].label}</figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}

function SectionHead({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-xs tracking-[0.2em] uppercase text-accent font-semibold">{eyebrow}</span>
      <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function ProductCard({
  p, compact = false,
}: {
  p: { name: string; desc: string; cat: string; img: string; badge: string };
  compact?: boolean;
}) {
  const enquireMsg = `Hello! I'm interested in "${p.name}" (${p.cat}). Could you share more details?`;
  return (
    <div className="group flex flex-col rounded-2xl bg-card border border-border overflow-hidden hover:shadow-elegant hover:-translate-y-1 transition-all duration-300">
      <div className={`relative ${compact ? "aspect-square" : "aspect-[4/5]"} overflow-hidden bg-muted`}>
        <img src={p.img} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition duration-700" />
        <span className="absolute top-3 left-3 text-[10px] px-2 py-1 rounded-full gold-gradient text-charcoal font-semibold">{p.badge}</span>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-white/90 backdrop-blur text-charcoal font-semibold">
          <Store className="h-3 w-3" /> In Store
        </span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="text-[10px] tracking-wider uppercase text-muted-foreground">{p.cat}</div>
        <div className="mt-1 font-semibold text-sm line-clamp-2 min-h-[40px]">{p.name}</div>
        {!compact && <p className="mt-1 text-xs text-muted-foreground line-clamp-2 min-h-[32px]">{p.desc}</p>}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-gold/15 text-charcoal font-semibold">
            <Sparkles className="h-3 w-3" /> Many Designs Available
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">
            <Store className="h-3 w-3" /> Available In Store
          </span>
        </div>
        <a
          href={waLink(enquireMsg)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2 rounded-full text-sm font-medium bg-[oklch(0.6_0.18_145)] text-white hover:opacity-90 transition"
        >
          <MessageCircle className="h-4 w-4" /> WhatsApp Enquiry
        </a>
      </div>
    </div>
  );
}
