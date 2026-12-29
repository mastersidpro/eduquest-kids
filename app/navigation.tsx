"use client";

import Image from "next/image";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation({ filipino }: { filipino: boolean }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["home", filipino ? "Simula" : "Home"],
    ["about", filipino ? "Tungkol" : "About"],
    ["learning", filipino ? "Pag-aaral" : "Learning"],
    ["features", filipino ? "Mga Tampok" : "Features"],
    ["parents", filipino ? "Magulang" : "Parents"],
    ["faq", "FAQ"],
  ];

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#home" onClick={() => setOpen(false)}>
          <Image
            src="/brand/logo-horizontal.png"
            alt="EduQuest Kids"
            width={186}
            height={62}
          />
        </a>
        <nav id="links" className={open ? "open" : ""}>
          {links.map(([id, name]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </nav>
        <div className="languages">
          {["en", "fil"].map((lang) => (
            <a
              key={lang}
              href={"/" + lang}
              lang={lang}
              aria-label={lang === "en" ? "English" : "Filipino"}
              aria-current={(lang === "fil") === filipino ? "page" : undefined}
              onClick={(event) => {
                event.currentTarget.hash = window.location.hash;
                setOpen(false);
              }}
            >
              {lang.toUpperCase()}
            </a>
          ))}
        </div>
        <a
          className="pill"
          // href={process.env.NEXT_PUBLIC_APK}
          href="https://drive.google.com/file/d/1HsyFWEZCl-58FCrRj-KnPiKqz3vbFbJi/view?usp=drive_link"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
        >
          <Download size={18} aria-hidden="true" />
          <span>{filipino ? "I-download ang APK" : "Download APK"}</span>
        </a>
        <button
          aria-label="Menu"
          aria-controls="links"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
