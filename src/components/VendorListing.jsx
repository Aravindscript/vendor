import React, { useMemo, useState } from "react";
import { ArrowRight, Search, MapPin, Star, SlidersHorizontal, Sparkles } from "lucide-react";
import "../components/VendorListing.css";
import heroImage from "../assets/sweets/hero/sweets-hero.png";



export default function VendorListing({ vendors, onView }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const categories = ["All", "Premium Sweets", "Traditional Sweets", "Snacks & Savouries", "Luxury Mithai", "Dessert Studio"];
  const filtered = useMemo(() => {
    let list = vendors.filter(v => (category === "All" || v.category === category) &&
      `${v.name} ${v.location} ${v.category} ${v.specialties.join(" ")}`.toLowerCase().includes(search.toLowerCase()));
    if (sort === "rating") list = [...list].sort((a,b) => Number(b.rating)-Number(a.rating));
    if (sort === "price") list = [...list].sort((a,b) => Number(a.price.replace(/[₹,]/g,""))-Number(b.price.replace(/[₹,]/g,"")));
    return list;
  }, [vendors, search, category, sort]);

  return <div className="vl-page">
    <section className="vl-hero">
      <div className="vl-hero-image" style={{ backgroundImage: `linear-gradient(90deg, #251718 0%, #2b1b1bdc 43%, #2b1b1b38 100%), url(${heroImage})` }}/>
      <div className="vl-hero-content">
        <div className="vl-eyebrow"><span/> THE VK FEST HUB COLLECTION</div>
        <h1>Little bites.<br/><em>Beautiful</em> celebrations.</h1>
        <p>Discover handpicked sweet & snack makers to bring a little more joy to your special day.</p>
        <div className="vl-hero-note"><Sparkles size={15}/> Curated local makers · Made for your moments</div>
      </div>
      <div className="vl-hero-stamp"><span>MADE WITH</span><strong>♡</strong><span>FOR YOUR DAY</span></div>
    </section>

    <section className="vl-content" id="vendors">
      <div className="vl-heading-row">
        <div><div className="vl-kicker">FIND YOUR PERFECT MATCH</div><h2>Sweet & Snacks <em>Vendors</em></h2><p>Explore trusted specialists for your celebration menu.</p></div>
        <div className="vl-count"><strong>{filtered.length.toString().padStart(2,"0")}</strong><span>MAKERS TO EXPLORE</span></div>
      </div>
      <div className="vl-toolbar">
        <label className="vl-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by shop, speciality or location..."/></label>
        <label className="vl-sort"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="rating">Top rated</option><option value="price">Price: low to high</option></select></label>
      </div>
      <div className="vl-chips">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <div className="vl-grid">
        {filtered.map((v,i)=><article className="vl-card" key={v.id} style={{"--delay":`${i*45}ms`}}>
          <button className="vl-card-image" onClick={()=>onView(v.id)} aria-label={`View ${v.name} details`}>
            
            <img
  src={v.image}
  alt={v.name}
  className="sweet-common-image"
/><span className="vl-card-index">{String(i+1).padStart(2,"0")}</span><span className="vl-card-arrow"><ArrowRight size={18}/></span></button>
          <div className="vl-card-body">
            <div className="vl-card-meta"><span>{v.category}</span><span className="vl-rating"><Star size={13} fill="currentColor"/> {v.rating} <small>({v.reviews})</small></span></div>
            <h3>{v.name}</h3><p className="vl-tagline">{v.tagline}</p>
            <div className="vl-location"><MapPin size={14}/>{v.location}</div>
            <div className="vl-card-bottom"><div><small>STARTING FROM</small><strong>{v.price}<small> / kg</small></strong></div><button onClick={()=>onView(v.id)}>View details <ArrowRight size={15}/></button></div>
          </div>
        </article>)}
      </div>
      {filtered.length===0 && <div className="vl-empty">No vendors match your search. Try another name or category.</div>}
      <div className="vl-bottom-note"><span/> Every celebration deserves something special <span/></div>
    </section>
  </div>;
}
