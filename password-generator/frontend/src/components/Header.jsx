
import React from "react";
import { ShieldCheck } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <ShieldCheck size={27} />
        <span>Pass<span className="logo-highlight">Guard</span></span>
      </div>

      <div className="header-label">
        <span className="status-dot"></span>
        Secure Password Generator
      </div>
    </header>
  );
}

export default Header;
