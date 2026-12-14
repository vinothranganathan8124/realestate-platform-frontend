import Link from "next/link";
import { ArrowUpRight, BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import type { Property } from "@/types";
import { formatPrice } from "@/utils/format";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="listing-card">
      <Link href={`/properties/${property.id}`} className="listing-image-link" aria-label={`View ${property.title}`}>
        <span className="listing-image" style={{ backgroundImage: `url('${property.images[0]?.url ?? ""}')` }} />
        <span className="listing-badge">{property.transaction === "buy" ? "FOR SALE" : "FOR RENT"}</span>
        <span className="listing-open"><ArrowUpRight size={17} /></span>
      </Link>
      <div className="listing-copy">
        <div className="listing-price-row"><strong>{formatPrice(property.price, property.transaction)}</strong><span>{property.type}</span></div>
        <Link href={`/properties/${property.id}`} className="listing-title">{property.title}</Link>
        <p className="listing-location"><MapPin size={14} /> {property.locality}, {property.city}</p>
        <div className="listing-facts">
          <span><BedDouble size={15} /> {property.bedrooms} beds</span>
          <span><Bath size={15} /> {property.bathrooms} baths</span>
          <span><Ruler size={15} /> {property.area.toLocaleString("en-IN")} sq.ft.</span>
        </div>
      </div>
    </article>
  );
}
