
import React, { useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  MapPin,
  Send,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  Users,
  Wallet,
  Clock3,
  Utensils
} from "lucide-react";

import "./QuotePage.css";

const today = new Date().toISOString().split("T")[0];

export default function QuotePage({ vendor, onBack, onHome }) {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    eventType: "Wedding",
    eventDate: "",
    eventTime: "Lunch",
    venue: "",
    guestCount: "100",
    sweets: [],
    snacks: [],
    sweetQty: "5",
    snackQty: "5",
    budget: "₹10,000 – ₹25,000",
    delivery: "Deliver to venue",
    notes: "",
    agree: false
  });

  const [errors, setErrors] = useState({});

  const sweetOptions = [
    "Mysore Pak",
    "Laddu",
    "Jangiri",
    "Kaju Katli",
    "Halwa",
    "Peda",
    "Assorted Sweet Box"
  ];

  const snackOptions = [
    "Mixture",
    "Ribbon Pakoda",
    "Thattai",
    "Murukku",
    "Seedai",
    "Kara Sev",
    "Masala Peanuts"
  ];

  const update = (key, value) => {
    setForm(old => ({ ...old, [key]: value }));
  };

  const toggle = (key, value) => {
    setForm(old => ({
      ...old,
      [key]: old[key].includes(value)
        ? old[key].filter(x => x !== value)
        : [...old[key], value]
    }));
  };

  // LIVE QUOTATION CALCULATION

  const sweetQuantity = Math.max(0, Number(form.sweetQty) || 0);
  const snackQuantity = Math.max(0, Number(form.snackQty) || 0);

  const totalQuantity = sweetQuantity + snackQuantity;

  const startingPrice =
    Number(String(vendor.price || "").replace(/[^\d.]/g, "")) || 0;

  const estimatedTotal = totalQuantity * startingPrice;

  const selectedItems = [...form.sweets, ...form.snacks];

  // WHATSAPP MESSAGE

  const rawPhone = String(vendor.phone || "").replace(/\D/g, "");

  const whatsappNumber =
    rawPhone.length === 10
      ? `91${rawPhone}`
      : rawPhone.startsWith("0")
        ? `91${rawPhone.slice(1)}`
        : rawPhone;

  const whatsappMessage = encodeURIComponent(
    `Hello ${vendor.name}, I would like to enquire about an event quotation.\n\n` +
    `Name: ${form.fullName || "Not provided"}\n` +
    `Event: ${form.eventType}\n` +
    `Date: ${form.eventDate || "Not selected"}\n` +
    `Guests: ${form.guestCount}\n` +
    `Venue: ${form.venue || "Not provided"}\n` +
    `Selected items: ${selectedItems.length ? selectedItems.join(", ") : "Not selected"}\n` +
    `Approximate quantity: ${totalQuantity} kg\n` +
    `Budget: ${form.budget}\n\n` +
    `Please share the quotation details.`
  );

  const validate = () => {
    const e = {};

    if (!form.fullName.trim()) {
      e.fullName = "Please enter your name.";
    }

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address.";
    }

    if (!form.eventDate) {
      e.eventDate = "Choose your event date.";
    }

    if (form.eventDate && form.eventDate < today) {
      e.eventDate = "Choose a future date.";
    }

    if (!form.venue.trim()) {
      e.venue = "Enter your event venue.";
    }

    if (form.sweets.length === 0 && form.snacks.length === 0) {
      e.menu = "Choose at least one sweet or snack.";
    }

    if (!form.agree) {
      e.agree = "Please accept the enquiry confirmation.";
    }

    setErrors(e);

    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();

    if (validate()) {
      setSubmitted(true);
    }
  };

  const input = (label, key, placeholder, type = "text", required = true) => (
    <label className="qp-field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>

      <input
        type={type}
        value={form[key]}
        placeholder={placeholder}
        min={type === "date" ? today : undefined}
        onChange={e => update(key, e.target.value)}
      />

      {errors[key] && (
        <small className="qp-error">{errors[key]}</small>
      )}
    </label>
  );

  // SUCCESS SCREEN

  if (submitted) {
    return (
      <div className="qp-page">
        <div className="qp-success">

          <div className="qp-success-icon">
            <CheckCircle2 />
          </div>

          <div className="qp-kicker">ENQUIRY READY</div>

          <h1>
            Thank you, {form.fullName.split(" ")[0]}.
          </h1>

          <p>
            Your quote request for <strong>{vendor.name}</strong> has been
            captured in this demo. In a live project, connect this form
            to your backend or email service to deliver the enquiry.
          </p>

          <div className="qp-summary">
            <span>
              EVENT DATE
              <strong>{form.eventDate}</strong>
            </span>

            <span>
              GUESTS
              <strong>{form.guestCount}</strong>
            </span>

            <span>
              VENDOR
              <strong>{vendor.name}</strong>
            </span>
          </div>

          <button onClick={onHome}>
            Back to vendors <ArrowRight size={16} />
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="qp-page">

      <div className="qp-top">
        <button onClick={onBack}>
          <ArrowLeft size={15} />
          Back to vendor details
        </button>

        <span>
          QUOTE REQUEST <b>/</b> {vendor.name.toUpperCase()}
        </span>
      </div>

      <div className="qp-layout">

        <div className="qp-form-area">

          <div className="qp-heading">
            <div className="qp-kicker">LET'S MAKE IT MEMORABLE</div>

            <h1>
              Your celebration,
              <br />
              <em>your sweet selection.</em>
            </h1>

            <p>
              Tell us a little about your event. The vendor can use
              these details to prepare a personalised quotation.
            </p>
          </div>

          {/* FOUR STEP PROGRESS TRACKER */}

          <div className="qp-progress">
            <div className="qp-progress-step active">
              <span>01</span>
              <p>Your details</p>
            </div>

            <div className="qp-progress-line" />

            <div className="qp-progress-step active">
              <span>02</span>
              <p>Event info</p>
            </div>

            <div className="qp-progress-line" />

            <div className="qp-progress-step active">
              <span>03</span>
              <p>Menu</p>
            </div>

            <div className="qp-progress-line" />

            <div className="qp-progress-step active">
              <span>04</span>
              <p>Review</p>
            </div>
          </div>

          <form className="qp-form" onSubmit={submit} noValidate>

            {/* SECTION 01 */}

            <section className="qp-section">

              <div className="qp-section-title">
                <span>01</span>

                <div>
                  <h2>Your details</h2>
                  <p>Who should we contact about this enquiry?</p>
                </div>
              </div>

              <div className="qp-fields two">
                {input("Full name", "fullName", "Enter your full name")}

                {input("Mobile number", "phone", "10-digit mobile number", "tel")}

                {input("Email address", "email", "you@example.com", "email")}
              </div>

            </section>

            {/* SECTION 02 */}

            <section className="qp-section">

              <div className="qp-section-title">
                <span>02</span>

                <div>
                  <h2>Event information</h2>
                  <p>Help us understand the celebration.</p>
                </div>
              </div>

              <div className="qp-fields two">

                <label className="qp-field">
                  <span>Event type <b>*</b></span>

                  <select
                    value={form.eventType}
                    onChange={e => update("eventType", e.target.value)}
                  >
                    {[
                      "Wedding",
                      "Engagement",
                      "Reception",
                      "Birthday",
                      "Baby Shower",
                      "Housewarming",
                      "Corporate Event",
                      "Other"
                    ].map(x => <option key={x}>{x}</option>)}
                  </select>
                </label>

                {input("Event date", "eventDate", "Select event date", "date")}

                <label className="qp-field">
                  <span>Preferred time <b>*</b></span>

                  <select
                    value={form.eventTime}
                    onChange={e => update("eventTime", e.target.value)}
                  >
                    {[
                      "Breakfast",
                      "Lunch",
                      "Evening",
                      "Dinner",
                      "Full day"
                    ].map(x => <option key={x}>{x}</option>)}
                  </select>
                </label>

                <label className="qp-field">
                  <span>Estimated guests <b>*</b></span>

                  <select
                    value={form.guestCount}
                    onChange={e => update("guestCount", e.target.value)}
                  >
                    {[
                      "Below 50",
                      "50",
                      "100",
                      "150",
                      "200",
                      "300",
                      "500",
                      "750",
                      "1000+"
                    ].map(x => <option key={x}>{x}</option>)}
                  </select>
                </label>

                {input("Event venue / hall", "venue", "Hall name, area or full address")}

              </div>

            </section>

            {/* SECTION 03 */}

            <section className="qp-section">

              <div className="qp-section-title">
                <span>03</span>

                <div>
                  <h2>Build your menu</h2>
                  <p>
                    Select the items you would like to include.
                    Choose at least one.
                  </p>
                </div>
              </div>

              <div className="qp-menu-group">
                <h3>Sweet selections</h3>

                <div className="qp-check-grid">
                  {sweetOptions.map(x => (
                    <label
                      key={x}
                      className={form.sweets.includes(x) ? "selected" : ""}
                    >
                      <input
                        type="checkbox"
                        checked={form.sweets.includes(x)}
                        onChange={() => toggle("sweets", x)}
                      />

                      <span>{x}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="qp-menu-group">
                <h3>Snacks & savouries</h3>

                <div className="qp-check-grid">
                  {snackOptions.map(x => (
                    <label
                      key={x}
                      className={form.snacks.includes(x) ? "selected" : ""}
                    >
                      <input
                        type="checkbox"
                        checked={form.snacks.includes(x)}
                        onChange={() => toggle("snacks", x)}
                      />

                      <span>{x}</span>
                    </label>
                  ))}
                </div>
              </div>

              {errors.menu && (
                <small className="qp-error">{errors.menu}</small>
              )}

              <div className="qp-fields two qp-qty">

                <label className="qp-field">
                  <span>Sweet quantity (approx. kg)</span>

                  <input
                    type="number"
                    min="0"
                    value={form.sweetQty}
                    onChange={e => update("sweetQty", e.target.value)}
                  />
                </label>

                <label className="qp-field">
                  <span>Snack quantity (approx. kg)</span>

                  <input
                    type="number"
                    min="0"
                    value={form.snackQty}
                    onChange={e => update("snackQty", e.target.value)}
                  />
                </label>

              </div>

            </section>

            {/* SECTION 04 */}

            <section className="qp-section">

              <div className="qp-section-title">
                <span>04</span>

                <div>
                  <h2>Finishing touches</h2>
                  <p>Delivery preferences and budget guidance.</p>
                </div>
              </div>

              <div className="qp-fields two">

                <label className="qp-field">
                  <span>Estimated budget</span>

                  <select
                    value={form.budget}
                    onChange={e => update("budget", e.target.value)}
                  >
                    {[
                      "Below ₹10,000",
                      "₹10,000 – ₹25,000",
                      "₹25,000 – ₹50,000",
                      "₹50,000 – ₹1,00,000",
                      "Above ₹1,00,000",
                      "Need vendor guidance"
                    ].map(x => <option key={x}>{x}</option>)}
                  </select>
                </label>

                <label className="qp-field">
                  <span>Delivery preference</span>

                  <select
                    value={form.delivery}
                    onChange={e => update("delivery", e.target.value)}
                  >
                    {[
                      "Deliver to venue",
                      "Self pickup",
                      "Discuss with vendor"
                    ].map(x => <option key={x}>{x}</option>)}
                  </select>
                </label>

              </div>

              <label className="qp-field qp-notes">
                <span>
                  Additional instructions <small>(optional)</small>
                </span>

                <textarea
                  rows="4"
                  value={form.notes}
                  onChange={e => update("notes", e.target.value)}
                  placeholder="Dietary needs, packaging, serving counter, custom requests..."
                />
              </label>

            </section>

            {/* EVENT REVIEW SUMMARY */}

            <section className="qp-review">

              <div className="qp-review-heading">
                <div className="qp-review-icon">
                  <ClipboardList size={20} />
                </div>

                <div>
                  <span>FINAL CHECK</span>
                  <h2>Review your enquiry</h2>
                  <p>Make sure your event details are correct.</p>
                </div>
              </div>

              <div className="qp-review-grid">

                <div>
                  <CalendarDays />
                  <span>Event date</span>
                  <strong>{form.eventDate || "Not selected"}</strong>
                </div>

                <div>
                  <Sparkles />
                  <span>Event type</span>
                  <strong>{form.eventType}</strong>
                </div>

                <div>
                  <Users />
                  <span>Guests</span>
                  <strong>{form.guestCount}</strong>
                </div>

                <div>
                  <MapPin />
                  <span>Delivery</span>
                  <strong>{form.delivery}</strong>
                </div>

              </div>

              <div className="qp-review-menu">
                <h3>Selected menu</h3>

                {selectedItems.length > 0 ? (
                  <div className="qp-review-tags">
                    {selectedItems.map(item => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                ) : (
                  <p>No menu items selected yet.</p>
                )}
              </div>

              <div className="qp-review-total">
                <span>Approximate quantity</span>
                <strong>{totalQuantity} kg</strong>
              </div>

              <div className="qp-review-total">
                <span>Indicative estimate</span>
                <strong>
                  ₹{estimatedTotal.toLocaleString("en-IN")}
                </strong>
              </div>

              <small>
                This is an indicative estimate based on the vendor's
                starting price. Final pricing must be confirmed by the vendor.
              </small>

            </section>

            {/* CONSENT */}

            <div className="qp-consent">

              <label>
                <input
                  type="checkbox"
                  checked={form.agree}
                  onChange={e => update("agree", e.target.checked)}
                />

                <span>
                  I confirm that the information provided is correct and
                  I agree to be contacted regarding this quotation.
                  <b> *</b>
                </span>
              </label>

              {errors.agree && (
                <small className="qp-error">{errors.agree}</small>
              )}

            </div>

            <button className="qp-submit" type="submit">
              Submit quote request <Send size={16} />
            </button>

            <p className="qp-required-note">
              <b>*</b> Required fields · This is a front-end demo form;
              connect an API/backend to save and send enquiries.
            </p>

          </form>

        </div>

        {/* RIGHT SIDEBAR */}

        <aside className="qp-sidebar">

          <div className="qp-vendor-card">

            <div className="qp-card-label">YOUR SELECTED VENDOR</div>

            <div className="qp-vendor-monogram">
              {vendor.name.split(" ").map(x => x[0]).slice(0, 2).join("")}
            </div>

            <h3>{vendor.name}</h3>

            <p>{vendor.category}</p>

            <div className="qp-vendor-location">
              <MapPin size={14} />
              {vendor.location}
            </div>

            <div className="qp-sidebar-divider" />

            <div className="qp-sidebar-line">
              <CalendarDays />
              <span>
                Event date
                <strong>{form.eventDate || "Not selected yet"}</strong>
              </span>
            </div>

            <div className="qp-sidebar-line">
              <ClipboardList />
              <span>
                Guest estimate
                <strong>{form.guestCount} guests</strong>
              </span>
            </div>

            <div className="qp-sidebar-line">
              <Sparkles />
              <span>
                Starting price
                <strong>{vendor.price} / kg</strong>
              </span>
            </div>

          </div>

          {/* LIVE SIDEBAR SUMMARY */}

          <div className="qp-live-summary">

            <div className="qp-live-title">
              <div>
                <span>YOUR ORDER</span>
                <h3>Live summary</h3>
              </div>

              <Utensils size={21} />
            </div>

            <div className="qp-live-row">
              <span>Selected sweets</span>
              <strong>{form.sweets.length} items</strong>
            </div>

            <div className="qp-live-row">
              <span>Selected snacks</span>
              <strong>{form.snacks.length} items</strong>
            </div>

            <div className="qp-live-row">
              <span>Total quantity</span>
              <strong>{totalQuantity} kg</strong>
            </div>

            <div className="qp-live-divider" />

            <div className="qp-live-total">
              <span>Estimated amount</span>
              <strong>₹{estimatedTotal.toLocaleString("en-IN")}</strong>
            </div>

            <p>
              Final quotation may change depending on menu choices,
              delivery and vendor confirmation.
            </p>

          </div>

          {/* WHATSAPP ENQUIRY */}

          {whatsappNumber && (
            <a
              className="qp-whatsapp"
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} />

              <span>
                <strong>Chat with vendor</strong>
                <small>Continue your enquiry on WhatsApp</small>
              </span>

              <ArrowRight size={17} />
            </a>
          )}

          {/* HOW IT WORKS */}

          <div className="qp-help">

            <ShieldCheck />

            <strong>How it works</strong>

            <ol>
              <li>Complete your event details.</li>
              <li>Select your preferred sweets and snacks.</li>
              <li>Submit the request for a tailored quotation.</li>
            </ol>

            <p>
              Tip: Share an approximate guest count even if your final
              number is not confirmed.
            </p>

          </div>

        </aside>

      </div>
    </div>
  );
}
