"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bath, BedDouble, Check, MapPin, Ruler, Share2 } from "lucide-react";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PropertyCard } from "@/components/property/property-card";
import { usePropertyQuery, useSimilarPropertiesQuery } from "@/lib/api";
import { formatPrice, titleCase } from "@/utils/format";
import { OwnerWorkspaceLink } from "@/components/layout/owner-workspace-link";

export default function PropertyDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { data: property, isLoading, isError } = usePropertyQuery(id);
  const { data: similar = [] } = useSimilarPropertiesQuery(id, { skip: !property });
  if (isLoading) return <main className="app-page"><p className="loading-message">Loading property…</p></main>;
  if (isError || !property) return <main className="app-page"><div className="empty-state"><h1>Home not found</h1><p>This listing may have been removed.</p><Link className="button button-dark" href="/properties">Explore homes</Link></div></main>;

  return <main className="app-page detail-page">
    <header className="app-page-header"><Link href="/" className="brand"><span className="brand-symbol">N</span><span>Real Estate<span className="brand-period">.</span></span></Link><nav><Link href="/">Home</Link><Link href="/properties">Explore homes</Link><OwnerWorkspaceLink /></nav><Link className="button button-outline" href="/login">Sign in</Link></header>
    <div className="detail-breadcrumb"><Link href="/properties"><ArrowLeft size={15} /> All homes</Link><span> / {property.city} / {property.locality}</span></div>
    <section className="detail-gallery">{property.images?.slice(0, 3).map((image, index) => <div className={`detail-image detail-image-${index + 1}`} key={image.url} role="img" aria-label={image.alt} style={{ backgroundImage: `url('${image.url}')` }}>{index === 2 && property.images.length > 3 && <span>+{property.images.length - 3} photos</span>}</div>)}</section>
    <div className="detail-layout"><div className="detail-main-copy"><div className="detail-type-row"><span className="listing-badge listing-badge-inline">FOR {property.transaction.toUpperCase()}</span><span>{titleCase(property.type)}</span><span>Posted {new Date(property.postedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div><h1>{property.title}</h1><p className="detail-location"><MapPin size={17} /> {property.locality}, {property.city}</p><div className="detail-facts"><span><BedDouble size={19} /><strong>{property.bedrooms}</strong><small>Bedrooms</small></span><span><Bath size={19} /><strong>{property.bathrooms}</strong><small>Bathrooms</small></span><span><Ruler size={19} /><strong>{property.area.toLocaleString("en-IN")}</strong><small>Square feet</small></span></div><section className="detail-section"><p className="dashboard-kicker">THE HOME</p><h2>A little about this place</h2><p className="detail-description">{property.description}</p></section><section className="detail-section"><p className="dashboard-kicker">THE DETAILS</p><h2>Made for everyday living</h2><div className="amenity-list">{property.amenities?.map((amenity) => <span key={amenity.id}><Check size={15} />{amenity.name}</span>)}</div><div className="detail-meta"><span>Furnishing</span><strong>{property.furnishing}</strong><span>Property type</span><strong>{titleCase(property.type)}</strong><span>Listing type</span><strong>{titleCase(property.transaction)}</strong></div></section><section className="owner-card"><span className="owner-avatar">{property.owner?.name.split(" ").map((part) => part[0]).join("")}</span><div><p className="dashboard-kicker">PROPERTY CONTACT</p><h3>{property.owner?.name}</h3><span>{property.owner?.role}</span></div>{property.owner?.phone && <a className="owner-phone" href={`tel:${property.owner.phone.replaceAll(" ", "")}`}>{property.owner.phone} <ArrowUpRight size={14} /></a>}</section></div>
      <aside className="inquiry-card"><p className="dashboard-kicker">MAKE IT A LITTLE CLOSER</p><strong className="detail-price">{formatPrice(property.price, property.transaction)}</strong><span className="inquiry-caption">{property.transaction === "rent" ? "Monthly rent" : "Asking price"}</span><h2>Ask about this home</h2><InquiryForm propertyId={property.id} propertyTitle={property.title} /><div className="safe-note"><Share2 size={14} /> Your details are sent securely to the owner.</div></aside>
    </div>
    {similar.length > 0 && <section className="similar-section"><div className="similar-heading"><div><p className="dashboard-kicker">KEEP EXPLORING</p><h2>Places you might like</h2></div><Link href={`/properties?city=${encodeURIComponent(property.city)}`}>More in {property.city} <ArrowUpRight size={15} /></Link></div><div className="listing-grid similar-grid">{similar.map((item) => <PropertyCard key={item.id} property={item} />)}</div></section>}
  </main>;
}
