import Footer from "@/components/client/layout/footer";
import NavBar from "@/components/client/layout/navbar";
import React from "react";
import "./site.css";

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="foundation-site">
      <a className="skip-link" href="#main-content">मुख्य सामग्रीमा जानुहोस्</a>
      <NavBar />
      {children}
      <Footer />
    </div>
  );
};

export default ClientLayout;
