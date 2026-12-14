"use client";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Search, SlidersHorizontal } from "lucide-react";
import { PropertyCard } from "@/components/property/property-card";
import { FilterDrawer } from "@/components/property/filter-drawer";
import { useLazyPropertiesQuery, usePropertiesQuery } from "@/lib/api";
import type { Property } from "@/types";
import { titleCase } from "@/utils/format";
import { OwnerWorkspaceLink } from "@/components/layout/owner-workspace-link";

export default function PropertiesPage() { return <Suspense fallback={<main className="app-page"><p className="loading-message">Loading homes…</p></main>}><PropertiesContent /></Suspense>; }

function PropertiesContent() {
  const search = useSearchParams();
  const query = Object.fromEntries(search.entries());
  const city = search.get("city") ?? "";
  const transaction = search.get("transaction") ?? "";
  const sort = search.get("sort") ?? "newest";
  const allArgs = { city, transaction, propertyType: search.get("propertyType") ?? "", minPrice: search.get("minPrice") ?? "", maxPrice: search.get("maxPrice") ?? "", bedrooms: search.get("bedrooms") ?? "", page: search.get("page") ?? "1", pageSize: "10" };
  const args = Object.fromEntries(Object.entries(allArgs).filter(([, value]) => value !== ""));
  const { data, isLoading, isError } = usePropertiesQuery(args);
  const [loadNext, nextPage] = useLazyPropertiesQuery();
  const [extra, setExtra] = useState<{ key: string; items: Property[]; pagesLoaded: number }>({ key: "", items: [], pagesLoaded: 0 });
  const filterKey = JSON.stringify({ ...args, page: undefined });
  const additional = extra.key === filterKey ? extra.items : [];
  const properties = data?.items ?? [];
  const pagination = data?.pagination;
  const hasMore = pagination ? Number(args.page ?? 1) + (extra.key === filterKey ? extra.pagesLoaded : 0) < pagination.totalPages : false;
  const locationLabel = city ? ` in ${city}` : "";
  async function loadMore() {
    if (!hasMore) return;
    try {
      const nextPage = Number(args.page ?? 1) + (extra.key === filterKey ? extra.pagesLoaded : 0) + 1;
      const response = await loadNext({ ...args, page: String(nextPage) }).unwrap();
      setExtra((current) => ({ key: filterKey, items: [...(current.key === filterKey ? current.items : []), ...response.items], pagesLoaded: (current.key === filterKey ? current.pagesLoaded : 0) + 1 }));
    } catch { /* the search error state remains visible for retry */ }
  }

  return <main className="app-page">
    <header className="app-page-header"><Link href="/" className="brand"><span className="brand-symbol">N</span><span>Real Estate<span className="brand-period">.</span></span></Link><nav><Link href="/">Home</Link><Link href="/properties" className="current">Explore homes</Link><OwnerWorkspaceLink /></nav><Link className="button button-outline" href="/login">Sign in</Link></header>
    <section className="results-hero"><div><p className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT PLACE</p><h1>Homes worth<br /><em>coming home to.</em></h1><p>Explore places with the details that make a home feel like yours.</p></div><div className="results-hero-art" /></section>
    <section className="results-layout">
      <FilterDrawer><aside className="filter-panel"><div className="filter-title"><span><SlidersHorizontal size={16} /> Refine your search</span><Link href="/properties">Clear</Link></div><form action="/properties" method="get" className="filter-form">
        <label>City or locality<input defaultValue={city} name="city" placeholder="e.g. Chennai" /></label><label>Looking to<select defaultValue={transaction} name="transaction"><option value="">Buy or rent</option><option value="buy">Buy</option><option value="rent">Rent</option></select></label><label>Property type<select defaultValue={args.propertyType} name="propertyType"><option value="">Any type</option><option value="apartment">Apartment</option><option value="house">Independent house</option><option value="villa">Villa</option><option value="plot">Plot</option></select></label><div className="filter-pair"><label>Min. price<input defaultValue={args.minPrice} name="minPrice" inputMode="numeric" placeholder="₹ 0" /></label><label>Max. price<input defaultValue={args.maxPrice} name="maxPrice" inputMode="numeric" placeholder="No limit" /></label></div><label>Bedrooms<select defaultValue={args.bedrooms} name="bedrooms"><option value="">Any</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select></label><button className="button button-dark filter-apply" type="submit"><Search size={15} /> Apply filters</button>
      </form></aside></FilterDrawer>
      <div className="results-content"><div className="results-toolbar"><div><p className="dashboard-kicker">A PLACE FOR WHAT&apos;S NEXT</p><h2>{transaction ? titleCase(transaction) : "Explore homes"}{locationLabel}</h2><span>{pagination?.total ?? 0} homes</span></div><form action="/properties" method="get" className="sort-form">{Object.entries(query).filter(([key]) => key !== "sort").map(([key, val]) => <input key={key} name={key} type="hidden" value={val} />)}<label htmlFor="sort">Sort by</label><select defaultValue={sort} id="sort" name="sort"><option value="newest">Newest</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select><button type="submit">Apply</button></form></div>
        {isLoading ? <p className="loading-message">Loading homes…</p> : isError ? <p className="form-error" role="alert">Could not load homes. Please try again.</p> : properties.length || additional.length ? <div className="listing-grid">{[...properties, ...additional].map((property) => <PropertyCard key={property.id} property={property} />)}</div> : <div className="empty-state"><span className="empty-icon"><Search size={21} /></span><h3>No homes match those filters</h3><p>Try a nearby location or clear a filter to see more homes.</p><Link className="button button-dark" href="/properties">Clear all filters <ArrowRight size={15} /></Link></div>}
        {hasMore && <button className="load-more-link" disabled={nextPage.isLoading} onClick={loadMore} type="button">{nextPage.isLoading ? "Loading…" : "Load more homes"} <ArrowRight size={15} /></button>}
      </div>
    </section>
  </main>;
}
