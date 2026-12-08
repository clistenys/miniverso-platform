export const contact = {
  whatsapp: "https://wa.me/5598988118091",
  phone: "+55 (98) 98811-8091",
  email: "contato@meuminiverso.com",
};

export function BrandLogo() {
  return (
    <img
      className="mini-signature"
      src="/assets/miniverso/marca.png"
      alt="Miniverso"
    />
  );
}

export function ContactLinks() {
  return (
    <>
      <a href={contact.whatsapp}>{contact.phone}</a>
      <a className="email-comercial" href={"mailto:" + contact.email}>
        {contact.email}
      </a>
    </>
  );
}

export function SectionLabel({ children, ...props }) {
  return <div {...props}>{children}</div>;
}

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function ActionLink({ children, ...props }) {
  return (
    <a {...props}>
      {children}{" "}
      <span className="arr">
        <Arrow />
      </span>
    </a>
  );
}

export function FormField({ id, name, label, type = "text", required }) {
  const props = { id, name, required, placeholder: " ", autoComplete: "off" };
  return (
    <div className="field">
      {type === "textarea" ? (
        <textarea {...props} rows={3} />
      ) : (
        <input {...props} type={type} />
      )}
      <label htmlFor={id}>{label}</label>
      <span className="field-line" />
    </div>
  );
}
