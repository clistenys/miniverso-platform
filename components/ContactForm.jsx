import { useState } from "react";
import { Arrow, FormField, contact } from "./Brand";
export default function ContactForm({
  formId,
  phone,
  question,
  options,
  prompt,
}) {
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;
    const message = [];
    for (const [key, label] of [
      ["nome", "Nome"],
      ["email", "E-mail"],
      ["whatsapp", "WhatsApp"],
      ["empresa", "Empresa"],
      ["svc", "Interesse"],
      ["mensagem", "Projeto"],
    ]) {
      const values = data
        .getAll(key)
        .map((value) => String(value).trim())
        .filter(Boolean);
      if (["nome", "email", "mensagem"].includes(key) && !values.length) {
        setError("Preencha os campos obrigatórios");
        form.elements.namedItem(key).focus();
        return;
      }
      if (key === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values[0])) {
        setError("Confira o e-mail informado");
        form.elements.email.focus();
        return;
      }
      if (values.length)
        message.push(
          label +
            ": " +
            values
              .map((v) =>
                key === "svc" ? options.find(([id]) => id === v)?.[1] || v : v,
              )
              .join(", "),
        );
    }
    const url = new URL(contact.whatsapp);
    url.searchParams.set(
      "text",
      ["Olá, Miniverso! Gostaria de uma proposta.", ...message].join("\n"),
    );
    window.open(url.href, "_blank", "noopener,noreferrer");
    setError("");
  }
  return (
    <form
      className="form-right rv in"
      id="contactForm"
      data-form-id={formId}
      noValidate
      onSubmit={submit}
      onChange={() => setError("")}
    >
      <input
        type="checkbox"
        name="botcheck"
        hidden
        tabIndex={-1}
        aria-hidden="true"
      />
      <div className="field-wrap">
        <FormField name="nome" id="fname" label="Seu nome" required />
        <FormField
          type="email"
          name="email"
          id="femail"
          label="E-mail"
          required
        />
        {phone && (
          <FormField
            type="tel"
            name="whatsapp"
            id="fwhats"
            label="WhatsApp (opcional)"
          />
        )}
        <FormField name="empresa" id="fco" label="Empresa (opcional)" />
      </div>
      <div className="service-pick">
        <div className="sp-label">{question}</div>
        <div className="sp-options">
          {options.map(([id, title]) => (
            <label key={id} className="sp-opt">
              <input type="checkbox" name="svc" value={id} />
              <span>{title}</span>
            </label>
          ))}
        </div>
      </div>
      <FormField
        name="mensagem"
        id="fmsg"
        type="textarea"
        label={prompt}
        required
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit" className="form-submit">
        <span className="fs-text">Continuar no WhatsApp</span>
        <span className="fs-arr">
          <Arrow />
        </span>
      </button>
      <div className={"form-alt"}>
        <a href={contact.whatsapp} target={"_blank"} rel={"noopener"}>
          <div className={"fa-left"}>
            <div className={"fa-icon"}>
              <svg viewBox={"0 0 24 24"} xmlns={"http://www.w3.org/2000/svg"}>
                <path
                  d={
                    "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
                  }
                />
                <path
                  d={
                    "M12 0C5.373 0 0 5.373 0 12c0 2.123.558 4.116 1.532 5.845L0 24l6.335-1.508A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.368l-.36-.214-3.732.978.995-3.636-.235-.374A9.818 9.818 0 1112 21.818z"
                  }
                />
              </svg>
            </div>
            <div>
              <span className={"fa-label"}>Resposta rápida</span>{" "}
              <span className={"fa-text"}>Chamar no WhatsApp</span>
            </div>
          </div>
          <svg
            width={"14"}
            height={"14"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
          >
            <path d={"M7 17L17 7M9 7h8v8"} />
          </svg>
        </a>
      </div>
    </form>
  );
}
