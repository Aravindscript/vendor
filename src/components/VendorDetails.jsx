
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
  Sparkles,
  Gift,
  Heart,
  Package,
  ChevronRight
} from "lucide-react";
import "./VendorDetails.css";

export default function VendorDetails({ vendor, onBack, onQuote }) {
  const mapQuery = encodeURIComponent(vendor.map);

  const eventTypes = [
    { icon: Heart, title: "Weddings", text: "Sweet selections for wedding celebrations." },
    { icon: Gift, title: "Return Gifts", text: "Explore sweet boxes and gifting options." },
    { icon: Sparkles, title: "Family Events", text: "Plan selections for your special gathering." },
    { icon: Package, title: "Bulk Orders", text: "Discuss quantities and event requirements." }
  ];

  return (
    <div className="vd-page">

      {/* TOP NAVIGATION */}
      <div className="vd-topbar">
        <button onClick={onBack}>
          <ArrowLeft size={15} />
          Back to all vendors
        </button>

        <span>
          VENDOR PROFILE <b>/</b> {vendor.name.toUpperCase()}
        </span>
      </div>

      {/* HERO */}
      <section className="vd-hero">
        <div className="vd-hero-photo">
          <img src={vendor.gallery[0]} alt={vendor.name} />
        </div>

        <div className="vd-hero-shade" />

        <div className="vd-hero-copy">
          <div className="vd-pill">
            <span />
            VK FEST HUB SELECT
          </div>

          <p className="vd-overline">
            {vendor.category} · {vendor.years}
          </p>

          <h1>{vendor.name}</h1>

          <p className="vd-hero-tag">{vendor.tagline}</p>

          <div className="vd-hero-rating">
            <Star size={15} fill="currentColor" />
            {vendor.rating}
            <span>({vendor.reviews} guest reviews)</span>
          </div>

          <button className="vd-hero-cta" onClick={onQuote}>
            Plan an enquiry <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="vd-hero-bottom">
          <span><MapPin size={15} />{vendor.location}</span>
          <span><Clock3 size={15} />{vendor.hours}</span>
        </div>
      </section>

      <div className="vd-layout">

        <main className="vd-main">

          {/* ABOUT */}
          <section className="vd-section vd-about">
            <div className="vd-section-kicker">A LITTLE ABOUT THEM</div>

            <h2>
              Made with care.
              <br />
              <em>Served with love.</em>
            </h2>

            <p>{vendor.description}</p>

            <div className="vd-trust-row">
              <span><ShieldCheck /> Vendor profile</span>
              <span><CheckCircle2 /> Event enquiry support</span>
              <span><Sparkles /> Celebration selections</span>
            </div>
          </section>

          {/* SIGNATURE EXPERIENCE */}
          <section className="vd-section">
            <div className="vd-section-head">
              <div>
                <div className="vd-section-kicker">THE SIGNATURE COLLECTION</div>
                <h2>
                  Signature <em>experience</em>
                </h2>
              </div>
              <Sparkles className="vd-head-icon" />
            </div>

            <p className="vd-intro">
              Discover some of the special selections available from {vendor.name}.
            </p>

            <div className="vd-signature-grid">
              {vendor.specialties.map((item, index) => (
                <div className="vd-signature-card" key={item}>
                  <div className="vd-signature-number">
                    0{index + 1}
                  </div>

                  <div className="vd-signature-icon">
                    {index % 2 === 0 ? <Utensils /> : <Sparkles />}
                  </div>

                  <h3>{item}</h3>

                  <p>
                    Explore this selection and include it in your event enquiry.
                  </p>

                  <button onClick={onQuote}>
                    Enquire now <ArrowUpRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* WHY CHOOSE */}
          <section className="vd-section">
            <div className="vd-section-head">
              <div>
                <div className="vd-section-kicker">YOUR CELEBRATION, YOUR WAY</div>
                <h2>
                  Plan with <em>confidence</em>
                </h2>
              </div>
            </div>

            <div className="vd-benefit-grid">
              <div className="vd-benefit-card">
                <ShieldCheck />
                <h3>Vendor information</h3>
                <p>
                  Review the vendor profile, location and available details before enquiring.
                </p>
              </div>

              <div className="vd-benefit-card">
                <Utensils />
                <h3>Menu selection</h3>
                <p>
                  Browse the listed specialities and popular menu items.
                </p>
              </div>

              <div className="vd-benefit-card">
                <CalendarDays />
                <h3>Event planning</h3>
                <p>
                  Share your event date, guest count and requirements.
                </p>
              </div>
            </div>
          </section>

          {/* EVENT SERVICES */}
          <section className="vd-section">
            <div className="vd-section-head">
              <div>
                <div className="vd-section-kicker">MADE FOR YOUR OCCASION</div>
                <h2>
                  Celebration <em>enquiries</em>
                </h2>
              </div>
              <Heart className="vd-head-icon" />
            </div>

            <p className="vd-intro">
              Tell the vendor what you are planning. Final availability and services can be discussed directly.
            </p>

            <div className="vd-event-grid">
              {eventTypes.map(({ icon: Icon, title, text }) => (
                <button
                  className="vd-event-card"
                  key={title}
                  onClick={onQuote}
                >
                  <Icon />
                  <span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                  <ChevronRight />
                </button>
              ))}
            </div>
          </section>

          {/* MENU */}
          <section className="vd-section">
            <div className="vd-section-head">
              <div>
                <div className="vd-section-kicker">A TASTE OF THE MENU</div>
                <h2>
                  Popular <em>selections</em>
                </h2>
              </div>
              <Utensils className="vd-head-icon" />
            </div>

            <div className="vd-menu">
              {vendor.menu.map((item, index) => (
                <div className="vd-menu-item" key={item.name}>
                  <span>
                    <small>0{index + 1}</small>
                    {item.name}
                  </span>
                  <strong>{item.price}</strong>
                </div>
              ))}
            </div>

            <p className="vd-menu-note">
              Prices are indicative sample prices. Final pricing depends on quantity,
              customisation and event date. Please confirm with the vendor.
            </p>

            <button className="vd-menu-cta" onClick={onQuote}>
              Request menu quotation <ArrowUpRight size={15} />
            </button>
          </section>

          {/* LOCATION */}
          <section className="vd-section">
            <div className="vd-section-head">
              <div>
                <div className="vd-section-kicker">FIND THE SHOP</div>
                <h2>
                  Visit <em>the location</em>
                </h2>
              </div>
            </div>

            <div className="vd-address">
              <MapPin />

              <div>
                <strong>{vendor.location}</strong>
                <p>{vendor.address}</p>
              </div>

              <a
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noreferrer"
              >
                Open map <ArrowUpRight size={15} />
              </a>
            </div>

            <div className="vd-map">
              <iframe
                title={`${vendor.name} map`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </section>

          {/* GALLERY */}
          <section className="vd-section vd-gallery-section">
            <div className="vd-section-head">
              <div>
                <div className="vd-section-kicker">A CLOSER LOOK</div>
                <h2>
                  Sweet <em>moments</em>
                </h2>
              </div>
            </div>

            <div className="vd-gallery">
              {vendor.gallery.map((image, index) => (
                <img
                  key={`${image}-${index}`}
                  src={image}
                  alt={`${vendor.name} gallery ${index + 1}`}
                  loading="lazy"
                />
              ))}
            </div>
          </section>

        </main>

        {/* BOOKING SIDEBAR */}
        <aside className="vd-aside">
          <div className="vd-book-card">
            <div className="vd-aside-label">PLAN YOUR CELEBRATION</div>

            <div className="vd-price">
              <strong>{vendor.price}</strong>
              <span>/ kg onwards</span>
            </div>

            <p>
              Get a personalised estimate for your event.
              Share your date, venue and menu preferences.
            </p>

            <button onClick={onQuote}>
              Get a Quote <ArrowUpRight size={17} />
            </button>

            <div className="vd-aside-rule" />

            <div className="vd-info-line">
              <Clock3 />
              <span>
                <small>OPENING HOURS</small>
                {vendor.hours}
              </span>
            </div>

            <div className="vd-info-line">
              <Phone />
              <span>
                <small>CONTACT NUMBER</small>
                {vendor.phone}
              </span>
            </div>

            <div className="vd-info-line">
              <CalendarDays />
              <span>
                <small>EVENT ORDERS</small>
                Advance booking recommended
              </span>
            </div>

            <div className="vd-safe">
              <ShieldCheck />
              Your enquiry is intended for this vendor booking request.
            </div>
          </div>

          <div className="vd-tip">
            <Sparkles />
            <strong>A little planning tip</strong>
            <p>
              For large celebrations, share your estimated guest count
              and final menu at least 7–10 days ahead.
            </p>
          </div>
        </aside>

      </div>
    </div>
  );
}

