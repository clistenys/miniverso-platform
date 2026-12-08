import { useEffect, useState } from "react";
import { BrandLogo, ContactLinks, contact } from "./Brand";

export function SiteHeader({ links, back, cta, href = contact.whatsapp }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const resize = () => {
      if (innerWidth > 960) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("resize", resize);
    window.addEventListener("keydown", escape);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);
  const controls = (
    <>
      <a className="nav-btn" href={href} target="_blank" rel="noopener">
        <span className="dot" />
        {cta}
      </a>
      <button
        className={"nav-ham" + (open ? " open" : "")}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen(!open)}
      >
        <span />
        <span />
        <span />
      </button>
    </>
  );
  return (
    <>
      <nav className="nav" id="nav">
        {back && (
          <a className="nav-back" href={back[1]}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            {back[0]}
          </a>
        )}
        <a className="logo" href="/">
          <BrandLogo />
        </a>
        {back ? controls : <div className="nav-actions">{controls}</div>}
      </nav>
      <div id="menu-principal" className={"nav-mob" + (open ? " open" : "")}>
        {links.map(([label, url]) => (
          <a key={url} href={url} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-mob-cta" href={href} target="_blank" rel="noopener">
          <span className="dot" />
          {cta}
        </a>
      </div>
    </>
  );
}

export function SiteFooter({ links, heading = "Navegação" }) {
  const copyright = (
    <>
      © 2026 Miniverso · <a href="/politica-de-privacidade">Privacidade</a>
    </>
  );
  return (
    <footer
      className={"brand-footer " + (links ? "full-footer" : "compact-footer")}
    >
      {links ? (
        <>
          <div className="fg">
            <div className="fm">
              <a href="/">
                <BrandLogo />
              </a>
            </div>
            <div>
              <div className="fc-t">Contato</div>
              <ContactLinks />
            </div>
            <div>
              <div className="fc-t">{heading}</div>
              {links.map(([label, url]) => (
                <a key={url} href={url}>
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="fb">{copyright}</div>
        </>
      ) : (
        <>
          <a href="/">
            <BrandLogo />
          </a>
          <div>{copyright}</div>
          <div className="contatos-rodape">
            <ContactLinks />
          </div>
        </>
      )}
    </footer>
  );
}
