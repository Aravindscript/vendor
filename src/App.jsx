
import React from "react";
import SweetVendorModule from "./components/SweetVendorModule";
const BASE_URL = import.meta.env.BASE_URL;

export const getPublicAsset = (path) => {
  return `${BASE_URL}${path.replace(/^\/+/, "")}`;
};

function App() {
  return (
    <div>
      <SweetVendorModule />
    </div>
  );
}

export default App;

