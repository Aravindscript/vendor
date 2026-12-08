import React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  Star,
  ShieldCheck,
  CalendarDays,
  CheckCircle2,
  Utensils,
  Images,
  MessageSquare,
  UserRound,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import "./VendorDetails.css";

export default function VendorDetails({ vendor, onBack, onQuote }) {
  const mapText = vendor.map || vendor.address || vendor.location || "";
  const mapQuery = encodeURIComponent(mapText);
  const reviews = Array.isArray(vendor.reviewList)
    ? vendor.reviewList
    : Array.isArray(vendor.testimonials)
      ? vendor.testimonials
      : [];

  const menuItems = Array.isArray(vendor.menu) ? vendor.menu : [];
  const specialties = Array.isArray(vendor.specialties)
    ? vendor.specialties
    : [];

  const navigation = [
    { id: "vd-profile", label: "Profile", icon: UserRound },
    { id: "vd-reviews", label: "Reviews", icon: MessageSquare },
    { id: "vd-collections", label: "Collections", icon: Utensils },
    { id: "vd-location", label: "Location", icon: MapPin },
    { id: "vd-gallery", label: "Gallery", icon: Images }
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <div className="vd-page">
      {/* Keep your existing website navbar and footer outside this component. */}

      <div className="vd-topbar">
        <button type="button" onClick={onBack}>
          <ArrowLeft size={16} />
          Back to all vendors
        </button>

        <div className="vd-breadcrumb">
          Vendor Listing <span>/</span> <strong>{vendor.name}</strong>
        </div>
      </div>

      <div className="vd-shell">
        <aside className="vd-sidebar">
          <div className="vd-sidebar-vendor">
            <div className="vd-avatar">
              {vendor.gallery?.[0] ? (
                <img src={vendor.gallery[0]} alt={vendor.name} />
              ) : (
                <span>{vendor.name?.charAt(0) || "V"}</span>
              )}
            </div>
            <div>
              <strong>{vendor.name}</strong>
              <small>{vendor.category || "Wedding Vendor"}</small>
            </div>
          </div>

          <div className="vd-sidebar-label">EXPLORE VENDOR</div>

          <nav className="vd-side-nav" aria-label="Vendor details navigation">
            {navigation.map(({ id, label, icon: Icon }, index) => (
              <button
                type="button"
                key={id}
                className={index === 0 ? "vd-side-link vd-side-link-active" : "vd-side-link"}
                onClick={() => scrollToSection(id)}
              >
                <Icon size={17} />
                <span>{label}</span>
                <ChevronRight size={14} />
              </button>
            ))}
          </nav>

          <div className="vd-sidebar-help">
            <div className="vd-help-icon"><ShieldCheck size={19} /></div>
            <strong>Plan with confidence</strong>
            <p>Connect with this vendor and discuss your celebration requirements.</p>
            <button type="button" onClick={onQuote}>
              Contact vendor <ArrowUpRight size={14} />
            </button>
          </div>
        </aside>

        <main className="vd-content">
          <section className="vd-welcome">
            <div>
              <div className="vd-eyebrow">VK FEST HUB <span>•</span> VENDOR PROFILE</div>
              <h1>Discover {vendor.name}</h1>
              <p>Everything you need to know before planning your celebration.</p>
            </div>
            <button className="vd-back-mobile" type="button" onClick={onBack}>
              <ArrowLeft size={15} /> Vendors
            </button>
          </section>

          <section className="vd-hero-card" id="vd-profile">
            <div className="vd-hero-image">
              {vendor.gallery?.[0] && (
                <img src={vendor.gallery[0]} alt={`${vendor.name} featured`} />
              )}
              <div className="vd-hero-overlay" />
              <div className="vd-hero-copy">
                <span className="vd-verified"><ShieldCheck size={14} /> VK FEST HUB SELECT</span>
                <p className="vd-hero-category">
                  {vendor.category || "Wedding Services"} {vendor.years ? `· ${vendor.years}` : ""}
                </p>
                <h2>{vendor.name}</h2>
                <p className="vd-hero-tagline">{vendor.tagline}</p>
                <div className="vd-rating-line">
                  <Star size={16} fill="currentColor" />
                  <strong>{vendor.rating || "New"}</strong>
                  <span>{vendor.reviews || 0} guest reviews</span>
                </div>
                <button className="vd-primary-btn" type="button" onClick={onQuote}>
                  Plan an enquiry <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
            <div className="vd-hero-meta">
              <div><MapPin size={16} /><span>{vendor.location || "Location not provided"}</span></div>
              <div><Clock3 size={16} /><span>{vendor.hours || "Hours not provided"}</span></div>
              {vendor.phone && <div><Phone size={16} /><span>{vendor.phone}</span></div>}
            </div>
          </section>

          <section className="vd-section vd-profile-section">
            <div className="vd-section-heading">
              <div>
                <span className="vd-section-kicker">GET TO KNOW THE VENDOR</span>
                <h2>Vendor <em>profile</em></h2>
              </div>
              <UserRound className="vd-heading-icon" />
            </div>
            <p className="vd-description">
              {vendor.description || "Contact this vendor to learn more about their services, experience and celebration packages."}
            </p>
            <div className="vd-trust-strip">
              <span><ShieldCheck size={17} /> Vendor information</span>
              <span><CheckCircle2 size={17} /> Enquiry support</span>
              <span><CalendarDays size={17} /> Event planning</span>
            </div>
          </section>

          <section className="vd-section" id="vd-reviews">
            <div className="vd-section-heading">
              <div>
                <span className="vd-section-kicker">CUSTOMER FEEDBACK</span>
                <h2>Guest <em>reviews</em></h2>
              </div>
              <MessageSquare className="vd-heading-icon" />
            </div>

            <div className="vd-review-summary">
              <div className="vd-review-score">
                <strong>{vendor.rating || "—"}</strong>
                <div className="vd-stars" aria-label="Vendor rating">
                  {[1, 2, 3, 4, 5].map((number) => (
                    <Star key={number} size={15} fill="currentColor" />
                  ))}
                </div>
                <small>Based on {vendor.reviews || 0} reviews</small>
              </div>
              <div className="vd-review-note">
                <strong>Experiences matter.</strong>
                <p>Read customer feedback and speak with the vendor about your event expectations.</p>
              </div>
            </div>

            {reviews.length > 0 ? (
              <div className="vd-review-list">
                {reviews.map((review, index) => (
                  <article className="vd-review-card" key={review.id || index}>
                    <div className="vd-review-card-top">
                      <strong>{review.name || review.customer || "Guest"}</strong>
                      <span><Star size={13} fill="currentColor" /> {review.rating || vendor.rating || "—"}</span>
                    </div>
                    <p>{review.comment || review.text || review.message}</p>
                    {review.date && <small>{review.date}</small>}
                  </article>
                ))}
              </div>
            ) : (
              <div className="vd-empty-reviews">
                <MessageSquare size={20} />
                <div>
                  <strong>Review details</strong>
                  <p>Customer review comments will appear here when review data is added to this vendor.</p>
                </div>
              </div>
            )}
          </section>

          <section className="vd-section" id="vd-collections">
            <div className="vd-section-heading">
              <div>
                <span className="vd-section-kicker">EXPLORE WHAT THEY OFFER</span>
                <h2>Signature <em>collections</em></h2>
              </div>
              <Utensils className="vd-heading-icon" />
            </div>
            <p className="vd-section-intro">
              Browse the popular items and special selections offered by {vendor.name}.
            </p>

            {specialties.length > 0 && (
              <div className="vd-collection-chips">
                {specialties.map((item, index) => (
                  <div className="vd-collection-chip" key={`${item}-${index}`}>
                    <span>{index + 1}</span>{item}
                  </div>
                ))}
              </div>
            )}

            <div className="vd-menu-heading">
              <div>
                <strong>Popular menu & collections</strong>
                <small>{menuItems.length} listed selections</small>
              </div>
              <span><Utensils size={16} /> MENU</span>
            </div>

            {menuItems.length > 0 ? (
              <div className="vd-menu-list">
                {menuItems.map((item, index) => (
                  <div className="vd-menu-item" key={item.name || index}>
                    <div className="vd-menu-item-name">
                      <span className="vd-menu-index">{String(index + 1).padStart(2, "0")}</span>
                      <div>
                        <strong>{item.name || item.title || item}</strong>
                        {item.description && <small>{item.description}</small>}
                      </div>
                    </div>
                    {item.price && <strong className="vd-menu-price">{item.price}</strong>}
                  </div>
                ))}
              </div>
            ) : (
              <div className="vd-empty-collections">
                <Utensils size={20} />
                <p>Menu and collection items have not been added yet.</p>
              </div>
            )}

            <p className="vd-menu-disclaimer">
              Prices and availability may vary depending on quantity, customisation and event date.
              Please confirm the final details directly with the vendor.
            </p>
            <button className="vd-outline-btn" type="button" onClick={onQuote}>
              Enquire about collections <ArrowUpRight size={15} />
            </button>
          </section>

          <section className="vd-section" id="vd-location">
            <div className="vd-section-heading">
              <div>
                <span className="vd-section-kicker">FIND THE VENDOR</span>
                <h2>Location & <em>directions</em></h2>
              </div>
              <MapPin className="vd-heading-icon" />
            </div>
            <div className="vd-location-card">
              <div className="vd-location-pin"><MapPin size={20} /></div>
              <div className="vd-location-copy">
                <strong>{vendor.location || "Vendor location"}</strong>
                <p>{vendor.address || vendor.map || "Full address has not been provided."}</p>
              </div>
              <a
                className="vd-map-link"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                Open Google Maps <ExternalLink size={14} />
              </a>
            </div>
            {mapText && (
              <div className="vd-map-frame">
                <iframe
                  title={`${vendor.name} Google Maps location`}
                  src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            )}
          </section>

          <section className="vd-section vd-gallery-section" id="vd-gallery">
            <div className="vd-section-heading">
              <div>
                <span className="vd-section-kicker">A CLOSER LOOK</span>
                <h2>Photo <em>gallery</em></h2>
              </div>
              <Images className="vd-heading-icon" />
            </div>
            <div className="vd-gallery">
              {(vendor.gallery || []).map((image, index) => (
                <img
                  key={`${image}-${index}`}
                  src={image}
                  alt={`${vendor.name} gallery ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>
          </section>

          <div className="vd-bottom-cta">
            <div>
              <span>READY TO PLAN?</span>
              <h2>Make your celebration memorable.</h2>
              <p>Share your event date and requirements with {vendor.name}.</p>
            </div>
            <button type="button" onClick={onQuote}>
              Get a quote <ArrowUpRight size={16} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
