
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const WHATSAPP_BROCHURE_URL =
  "https://wa.me/917290983117?text=Hi%20KARDB%20Equity%20Research%2C%20I%20would%20like%20to%20request%20the%20Offerings%20%26%20Pricing%20Brochure.%20Please%20share%20it%20with%20me.";

function playKayaBell() {
  try {
    const AudioContextClass =
      window.AudioContext ||
      (window as typeof window & {
        webkitAudioContext?: typeof AudioContext;
      }).webkitAudioContext;

    if (!AudioContextClass) return;

    const audio = new AudioContextClass();

    const playTone = (frequency: number, start: number) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = frequency;

      oscillator.connect(gain);
      gain.connect(audio.destination);

      const now = audio.currentTime + start;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);

      oscillator.start(now);
      oscillator.stop(now + 1.15);
    };

    void audio.resume().then(() => {
      playTone(880, 0);
      playTone(1174.66, 0.12);
      playTone(1760, 0.24);

      window.setTimeout(() => {
        void audio.close();
      }, 1800);
    }).catch(() => {
      void audio.close();
    });
  } catch {
    // Sound is optional; assistant remains functional.
  }
}

const actions = [
  {
    label: "Request Offerings & Pricing Brochure",
    href: WHATSAPP_BROCHURE_URL,
    icon: "↗",
    external: true,
  },
  {
    label: "View Subscription Plans",
    href: "/pricing",
    icon: "›",
  },
  {
    label: "Start Client KYC",
    href: "/kyc",
    icon: "›",
  },
  {
    label: "SEBI Registration & MITC",
    href: "/regulatory/mitc",
    icon: "›",
  },
];

export default function KAYA() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const previousPath = useRef(pathname);

  // Open KAYA after the regulatory notice is acknowledged.
  useEffect(() => {
    const handleMitcClosed = () => {
      setIsOpen(true);
      playKayaBell();
    };

    window.addEventListener("kardb:mitc-closed", handleMitcClosed);

    try {
      if (sessionStorage.getItem("kardb_regulatory_notice_seen")) {
        setIsOpen(true);
      }
    } catch {
      // Wait for the MITC close event.
    }

    return () => {
      window.removeEventListener("kardb:mitc-closed", handleMitcClosed);
    };
  }, []);

  // Reopen KAYA with sound whenever the user navigates to another public page.
  useEffect(() => {
    if (previousPath.current === pathname) return;

    previousPath.current = pathname;

    if (pathname === "/admin" || pathname.startsWith("/admin/")) {
      return;
    }

    try {
      if (sessionStorage.getItem("kardb_regulatory_notice_seen")) {
        setIsOpen(true);
        playKayaBell();
      }
    } catch {
      // Keep the assistant available through its floating button.
    }
  }, [pathname]);

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  const panelStyle = {
    width: "360px",
    maxWidth: "calc(100vw - 32px)",
    maxHeight: "min(480px, calc(100dvh - 100px))",
    display: "flex",
    flexDirection: "column" as const,
    overflow: "hidden",
    boxSizing: "border-box" as const,
    borderRadius: "16px",
    border: "1px solid #c9a45c",
    background: "#081426",
    color: "#ffffff",
    boxShadow: "0 15px 45px rgba(0,0,0,0.45)",
  };

  const actionStyle = {
    minHeight: "38px",
    boxSizing: "border-box" as const,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
    padding: "8px 11px",
    borderRadius: "8px",
    border: "1px solid rgba(201,164,92,0.4)",
    background: "#14243a",
    color: "#ffffff",
    textDecoration: "none",
    fontSize: "12px",
    lineHeight: 1.35,
  };

  return (
    <div
      style={{
        position: "fixed",
        right: "24px",
        bottom: "24px",
        zIndex: 9999,
        width: "fit-content",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "10px",
        boxSizing: "border-box",
      }}
    >
      {isOpen && (
        <section
          role="dialog"
          aria-label="KAYA virtual assistant"
          style={panelStyle}
        >
          {/* HEADER */}
          <header
            style={{
              flexShrink: 0,
              padding: "12px 14px",
              background: "#101d30",
              borderBottom: "1px solid rgba(201,164,92,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "14px", fontWeight: 700 }}>
                <span style={{ color: "#e5c47b" }}>KAYA</span>
                <span style={{ color: "#ffffff", fontWeight: 500 }}>
                  {" "}— KARDB Virtual Assistant
                </span>
              </div>

              <p
                style={{
                  fontSize: "10px",
                  color: "#cbd5e1",
                  marginTop: "4px",
                }}
              >
                SEBI Reg. No.: INH000033293 | BSE: 7839
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close KAYA"
              style={{
                width: "28px",
                height: "28px",
                flexShrink: 0,
                border: 0,
                borderRadius: "50%",
                background: "#26364a",
                color: "white",
                fontSize: "19px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </header>

          {/* WELCOME AND SISTERS IMAGE */}
          <div
            style={{
              flexShrink: 0,
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) 76px",
              alignItems: "center",
              gap: "8px",
              padding: "11px 12px 8px",
            }}
          >
            <div
              style={{
                minWidth: 0,
                padding: "10px",
                border: "1px solid rgba(201,164,92,0.5)",
                borderRadius: "10px",
                background: "#14243a",
                fontSize: "11px",
                lineHeight: 1.55,
                overflowWrap: "break-word",
              }}
            >
              Hello! We are{" "}
              <strong style={{ color: "#e5c47b" }}>KA & YA</strong>
              {" "}— together, KAYA! Your friendly virtual guides at KARDB
              Equity Research. How may we assist you today?
            </div>

            <img
              src="/images/kaya-sisters.png"
              alt="KA and YA, the two friendly KAYA virtual guides"
              width={76}
              height={76}
              style={{
                display: "block",
                width: "76px",
                height: "76px",
                maxWidth: "76px",
                objectFit: "cover",
                objectPosition: "center",
                borderRadius: "10px",
                border: "1px solid #c9a45c",
              }}
            />
          </div>

          {/* QUICK ACTIONS */}
          <div
            style={{
              padding: "5px 12px 11px",
              overflowY: "auto",
              minHeight: 0,
            }}
          >
            <p
              style={{
                color: "#e5c47b",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "1px",
                marginBottom: "8px",
              }}
            >
              QUICK ASSISTANCE
            </p>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={
                    action.external ? "noopener noreferrer" : undefined
                  }
                  style={actionStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#e5c47b";
                    e.currentTarget.style.background = "#20334b";
                    e.currentTarget.style.boxShadow =
                      "0 0 8px rgba(229,196,123,0.25)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(201,164,92,0.4)";
                    e.currentTarget.style.background = "#14243a";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <span>{action.label}</span>

                  <span
                    style={{
                      flexShrink: 0,
                      color: "#e5c47b",
                      fontSize: "17px",
                      fontWeight: 700,
                    }}
                  >
                    {action.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* FOOTER */}
          <footer
            style={{
              flexShrink: 0,
              padding: "9px 12px",
              borderTop: "1px solid rgba(255,255,255,0.12)",
              background: "#101d30",
              textAlign: "center",
              fontSize: "9px",
              lineHeight: 1.45,
              color: "#aeb9c9",
            }}
          >
            Automated navigation & onboarding assistant.
            Does not provide investment advice.
          </footer>
        </section>
      )}

      {/* FLOATING KAYA BUTTON */}
      <button
        type="button"
        onClick={() => {
          setIsOpen((open) => {
            if (!open) playKayaBell();
            return !open;
          });
        }}
        aria-label={isOpen ? "Close KAYA assistant" : "Open KAYA assistant"}
        aria-expanded={isOpen}
        style={{
          position: "relative",
          width: "130px",
          height: "52px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          borderRadius: "30px",
          border: "1px solid #d8b66c",
          background: "#081426",
          color: "#e5c47b",
          fontSize: "14px",
          fontWeight: 700,
          letterSpacing: "2px",
          cursor: "pointer",
          boxShadow: "0 5px 25px rgba(0,0,0,0.35)",
        }}
      >
        <span style={{ fontSize: "20px" }}>◉</span>
        KAYA

        <span
          style={{
            position: "absolute",
            right: "7px",
            top: "6px",
            width: "9px",
            height: "9px",
            borderRadius: "50%",
            background: "#22c55e",
          }}
        />
      </button>
    </div>
  );
}
