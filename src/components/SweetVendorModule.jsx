import React, { useEffect, useState } from "react";
import { SiteNavbar, SiteFooter } from "./SiteChrome";
import VendorListing from "./VendorListing";
import VendorDetails from "./VendorDetails";
import QuotePage from "./QuotePage";
import vendors from "../data/sweetVendors";
import "./App.css";

function readRoute() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/");
  if (parts[0] === "vendor" && parts[1]) return { page: "details", vendorId: parts[1] };
  if (parts[0] === "quote" && parts[1]) return { page: "quote", vendorId: parts[1] };
  return { page: "listing", vendorId: null };
}

export default function SweetVendorModule() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const update = () => setRoute(readRoute());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const go = (hash) => {
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goHome = () => go("/vendors");
  const vendor = vendors.find((item) => item.id === route.vendorId);

  return (
    <div className="vk-module">
      <SiteNavbar onHome={goHome}/>
      <main key={`${route.page}-${route.vendorId || "all"}`} className="vk-page-enter">
        {route.page === "listing" && <VendorListing vendors={vendors} onView={(id) => go(`/vendor/${id}`)}/>}
        {route.page === "details" && (vendor ? <VendorDetails vendor={vendor} onBack={goHome} onQuote={() => go(`/quote/${vendor.id}`)}/> : <VendorListing vendors={vendors} onView={(id) => go(`/vendor/${id}`)}/>)}
        {route.page === "quote" && (vendor ? <QuotePage vendor={vendor} onBack={() => go(`/vendor/${vendor.id}`)} onHome={goHome}/> : <VendorListing vendors={vendors} onView={(id) => go(`/vendor/${id}`)}/>)}
      </main>
      <SiteFooter onHome={goHome}/>
    </div>
  );
}
