export default function PropertiesLoading() {
  return <main aria-label="Loading homes" className="app-page"><div className="skeleton-block listing-route-skeleton" /><div className="listing-grid loading-grid">{Array.from({ length: 4 }, (_, index) => <div className="listing-card skeleton-card" key={index}><div className="skeleton-image" /><div className="skeleton-lines"><span /><span /><span /></div></div>)}</div></main>;
}
