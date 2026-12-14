"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

export function SearchPanel() {
  const [transaction, setTransaction] = useState<"buy" | "rent">("buy");

  return (
    <form action="/properties" className="search-panel" id="find-a-home" method="get">
      <div className="search-topline">
        <div className="search-tabs" aria-label="Listing type">
          <button
            aria-pressed={transaction === "buy"}
            className={`search-tab${transaction === "buy" ? " search-tab-active" : ""}`}
            onClick={() => setTransaction("buy")}
            type="button"
          >Buy</button>
          <button
            aria-pressed={transaction === "rent"}
            className={`search-tab${transaction === "rent" ? " search-tab-active" : ""}`}
            onClick={() => setTransaction("rent")}
            type="button"
          >Rent</button>
        </div>
        <span className="search-hint"><SlidersHorizontal size={14} /> Start with the essentials</span>
      </div>

      <input type="hidden" name="transaction" value={transaction} />
      <div className="search-fields">
        <label className="search-field search-location-field">
          <span>LOCATION</span>
          <input autoComplete="off" name="city" placeholder="City, locality or landmark" />
        </label>
        <label className="search-field search-select-field">
          <span>PROPERTY TYPE</span>
          <select defaultValue="" name="propertyType">
            <option value="">Any property</option>
            <option value="apartment">Apartment</option>
            <option value="house">Independent house</option>
            <option value="villa">Villa</option>
            <option value="plot">Plot</option>
          </select>
        </label>
        <button className="search-submit" type="submit"><Search size={18} /><span>Find a home</span></button>
      </div>
      <p className="search-footnote">Thoughtful searches start with the details that matter to you.</p>
    </form>
  );
}
