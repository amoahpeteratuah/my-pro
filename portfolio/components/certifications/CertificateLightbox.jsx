"use client";

import Image from "next/image";

export default function CertificateLightbox({ certificate, setLightbox, imageRef }) {
  return (
    <div className="cert-lightbox absolute inset-0 z-20 grid place-items-center bg-[var(--bg)]/95 p-3 backdrop-blur-xl" onClick={() => setLightbox(false)}>
      <button
        ref={imageRef}
        type="button"
        aria-label={`Close full-size ${certificate.title} certificate`}
        onClick={() => setLightbox(false)}
        className="certificate-focusable relative h-full max-h-[78vh] w-full max-w-6xl focus-visible:outline"
      >
        <Image src={certificate.image} alt={`${certificate.title} certificate, full size`} fill sizes="95vw" quality={80} className="object-contain" />
      </button>
      <p className="pointer-events-none absolute bottom-5 text-center text-sm text-[var(--text)]">
        {certificate.title}
        {(certificate.issuer || certificate.year) && <span className="mt-1 block text-[var(--muted)]">{[certificate.issuer, certificate.year].filter(Boolean).join(" · ")}</span>}
      </p>
    </div>
  );
}
