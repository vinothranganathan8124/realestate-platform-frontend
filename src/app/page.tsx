import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BadgeCheck,
  Building2,
  Compass,
  KeyRound,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SearchPanel } from "@/components/forms/search-panel";
import { SiteHeader } from "@/components/layout/site-header";
import { FeaturedProperties } from "@/components/property/featured-properties";
import { OwnerListPropertyButton } from "@/components/layout/owner-list-property-button";

const homeStyles = [
  {
    name: "Apartments",
    detail: "A place that fits your everyday",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    type: "apartment",
  },
  {
    name: "Independent homes",
    detail: "A little more room to be you",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    type: "house",
  },
  {
    name: "Villas",
    detail: "Space for the life you imagine",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85",
    type: "villa",
  },
];

const cities = [
  { name: "Bengaluru", note: "Garden city living", image: "photo-1596176530529-78163a4f7af2" },
  { name: "Mumbai", note: "The city that moves", image: "photo-1570168007204-dfb528c6958f" },
  { name: "Chennai", note: "Coastal roots, city life", image: "photo-1582510003544-4d00b7f74220" },
  { name: "Hyderabad", note: "A city of new beginnings", image: "photo-1572445271230-a78b5944a659" },
];

const reasons = [
  {
    icon: Compass,
    title: "A clearer way to search",
    detail: "Bring your budget, location and must-haves together in one simple search.",
  },
  {
    icon: BadgeCheck,
    title: "Details that matter",
    detail: "Compare the things that shape daily life, from room count to neighbourhood.",
  },
  {
    icon: ShieldCheck,
    title: "Your move, at your pace",
    detail: "Explore first. Reach out when a place feels right for you.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={15} /> A better way to find home</p>
          <h1 id="hero-title">Find a place<br />to <em>belong.</em></h1>
          <p className="hero-description">
            The right home changes how every day feels. Start with a place, a plan,
            and a little room to imagine.
          </p>
          <div className="hero-points">
            <span><MapPin size={16} /> Search by neighbourhood</span>
            <span><KeyRound size={16} /> Buy or rent, your choice</span>
          </div>
        </div>

        <div className="hero-visual" role="img" aria-label="A sunlit contemporary home surrounded by greenery">
          <div className="hero-image-wash" />
          <div className="hero-note">
            <span className="note-mark"><Building2 size={18} /></span>
            <span><strong>Somewhere that feels like you.</strong><small>Let&apos;s find your next chapter.</small></span>
            <ArrowDownRight size={19} className="note-arrow" />
          </div>
          <span className="hero-caption">MADE FOR THE WAY YOU LIVE</span>
        </div>

        <SearchPanel />
        <div className="hero-index"><span>01</span><span className="index-line" /><span>FIND YOUR PLACE</span></div>
      </section>

      <section className="section-pad style-section" aria-labelledby="style-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> FIND YOUR FIT</p>
            <h2 id="style-title">A home for every<br /><em>kind of next.</em></h2>
          </div>
          <p className="section-intro">Start with the way you want to live. We&apos;ll help you find a place that feels right.</p>
        </div>

        <div className="style-grid">
          {homeStyles.map((style, index) => (
            <Link
              className={`style-card style-card-${index + 1}`}
              href={`/properties?propertyType=${style.type}`}
              key={style.name}
            >
              <span className="style-image" style={{ backgroundImage: `url('${style.image}')` }} />
              <span className="style-shade" />
              <span className="style-card-content">
                <span className="style-count">0{index + 1} / 03</span>
                <span className="style-name">{style.name}</span>
                <span className="style-detail">{style.detail}</span>
              </span>
              <span className="style-link-icon"><ArrowRight size={19} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section section-pad" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> A FEW PLACES TO START</p>
            <h2 id="featured-title">Homes with a little<br /><em>something special.</em></h2>
          </div>
          <Link className="text-link" href="/properties">Explore all homes <ArrowRight size={17} /></Link>
        </div>
        <FeaturedProperties />
      </section>

      <section className="city-section section-pad" aria-labelledby="city-title">
        <div className="section-heading city-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> PLACES TO BEGIN</p>
            <h2 id="city-title">A city that feels<br /><em>like your kind.</em></h2>
          </div>
          <Link className="text-link" href="/properties">Explore all places <ArrowRight size={17} /></Link>
        </div>
        <div className="city-grid">
          {cities.map((city) => (
            <Link className="city-card" href={`/properties?city=${encodeURIComponent(city.name)}`} key={city.name}>
              <span
                className="city-image"
                style={{ backgroundImage: `url('https://images.unsplash.com/${city.image}?auto=format&fit=crop&w=800&q=80')` }}
              />
              <span className="city-card-copy"><span>{city.note}</span><strong>{city.name}</strong></span>
              <span className="city-arrow"><ArrowRight size={17} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="promise-section section-pad" aria-labelledby="promise-title">
        <div className="promise-intro">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> THE REAL ESTATE DIFFERENCE</p>
          <h2 id="promise-title">A little more<br />peace of <em>mind.</em></h2>
          <p>Finding a home is a big decision. The experience around it should feel simple, considered and yours.</p>
          <Link className="promise-link" href="/properties">Start exploring <ArrowRight size={17} /></Link>
        </div>
        <div className="promise-list">
          {reasons.map(({ icon: Icon, title, detail }, index) => (
            <article className="promise-item" key={title}>
              <span className="promise-number">0{index + 1}</span>
              <span className="promise-icon"><Icon size={21} strokeWidth={1.7} /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="owner-section section-pad" id="list-your-property">
        <div className="owner-art" aria-hidden="true">
          <span className="owner-art-window" />
          <span className="owner-art-plant">✳</span>
        </div>
        <div className="owner-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> FOR HOMEOWNERS</p>
          <h2>Ready to list<br />your <em>property?</em></h2>
          <p>Add your property details and photos to get started. You can manage your listing from your owner workspace.</p>
          <OwnerListPropertyButton />
        </div>
      </section>

      <footer className="site-footer">
        <Link href="/" className="brand footer-brand"><span className="brand-symbol"><Building2 size={18} strokeWidth={1.7} /></span><span>Real Estate<span className="brand-period">.</span></span></Link>
        <p>Find a place to belong.</p>
        <nav aria-label="Footer navigation"><Link href="/properties">Explore homes</Link><a href="#list-your-property">List your property</a><Link href="/login">Sign in</Link></nav>
        <span className="footer-copy">© Real Estate. Made for finding home.</span>
      </footer>
    </main>
  );
}
