import MastheadStage from "@/components/MastheadStage";
import Dropcap from "@/components/Dropcap";
import {
  IconFoldedMitt,
  IconTwoBucket,
  IconStripLight,
  IconBeadTrio,
  IconRinseArc,
  IconFoamCannon,
  IconVerticalPass,
  IconBlockMap,
  IconKeyDrop,
  IconFolioS,
} from "@/components/Icons";
import CurbClock from "@/components/CurbClock";

/**
 * Shamar Hand Wash ·Issue No. 19
 *
 * Editorial Garage frame per binding spec (Fable MAX, 06-10-2026):
 *   masthead → what you get → the pass → the card → the block → the hand-back
 * Every chapter head is letterpress-debossed on cream paper; alternating
 * material layer (photographic ink panel ⇄ cream editorial paper) runs the
 * length of the magazine.
 *
 * Placeholders flagged with [PLACEHOLDER] swap as Semaj answers the family
 * intake (phone, address, hours, prices, IG, deposit handles, on-site video).
 */

// ──────── BUSINESS FACTS (intake locked 06-10-2026) ────────
const BRAND_DISPLAY = "SHAMAR'S";
const PHONE_DISPLAY = "(201) 705-7514";
const PHONE_HREF = "tel:+12017057514";
const SMS_HREF = "sms:+12017057514";
const ADDRESS = "635 South 19th Street, Newark, NJ 07103";
const MAP_QUERY = encodeURIComponent("635 South 19th Street, Newark NJ 07103");

export default function Home() {
  return (
    <main>
      <Masthead />
      <FolioNav />
      <TheWork />
      <PassVideoBand />
      <ThePass />
      <TheCard />
      <TheBlock />
      <TheHandBack />
      <Colophon />
    </main>
  );
}

/** Sticky per-brand nav: folio-chip strip under the masthead. */
function FolioNav() {
  const links = [
    { href: "#what-you-get", label: "What you get" },
    { href: "#how-we-wash", label: "How we wash" },
    { href: "#prices", label: "Prices" },
    { href: "#where-we-at", label: "Where we at" },
  ];
  return (
    <nav
      aria-label="Sections"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "rgba(11,10,8,0.88)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid rgba(242,237,226,0.08)",
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "0 16px",
        overflowX: "auto",
        scrollbarWidth: "none",
      }}
    >
      <a
        href="#top"
        className="mono"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          color: "var(--text)",
          padding: "14px 10px 14px 4px",
          minHeight: 48,
          flexShrink: 0,
        }}
      >
        <IconFolioS size={20} color="var(--accent)" />
        Shamar&apos;s
      </a>
      <div style={{ display: "flex", gap: 2, flex: 1 }}>
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="mono rule-amber"
            style={{
              color: "var(--muted)",
              padding: "14px 9px",
              minHeight: 48,
              display: "inline-flex",
              alignItems: "center",
              whiteSpace: "nowrap",
            }}
          >
            {l.label}
          </a>
        ))}
      </div>
      <a
        href={PHONE_HREF}
        className="mono"
        style={{
          color: "var(--bg)",
          background: "var(--accent)",
          borderRadius: 999,
          padding: "10px 16px",
          minHeight: 44,
          display: "inline-flex",
          alignItems: "center",
          fontWeight: 600,
          flexShrink: 0,
          whiteSpace: "nowrap",
        }}
      >
        Call
      </a>
    </nav>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   MASTHEAD ·magazine cover. Bead Field shader IS the cover photo.
   ──────────────────────────────────────────────────────────────────────── */
function Masthead() {
  return (
    <section
      id="top"
      style={{
        position: "relative",
        minHeight: "100svh",
        background: "var(--bg)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* THE SIGNATURE: wipe-to-reveal. The panel loads dusty; the visitor's
          finger is the mitt. Real photo flagged for swap to the on-site
          shoot of Shamar's spot when it lands. */}
      <MastheadStage src="/img/cover-night-profile.jpg" phoneHref={PHONE_HREF} />

      {/* Folio strip ·Issue No. 19, dateline, phone */}
      <header
        style={{
          position: "relative",
          padding: "22px 24px",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 24,
          flexWrap: "wrap",
          zIndex: 2,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            color: "var(--accent)",
          }}
        >
          <IconFolioS size={26} />
          <span className="mono" style={{ color: "var(--text)" }}>
            Issue No. 19 · South 19th St · Newark NJ
          </span>
        </div>
        <a
          href={PHONE_HREF}
          className="mono rule-amber"
          style={{
            color: "var(--text)",
            padding: "12px 0",
            minHeight: 44,
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          Call or text · {PHONE_DISPLAY}
        </a>
      </header>

      {/* Masthead wordmark */}
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 24px 40px",
          textAlign: "center",
          zIndex: 2,
        }}
      >
        <div
          className="reveal mono"
          style={{
            color: "var(--accent-glow)",
            marginBottom: 22,
            ["--d" as string]: "120ms",
          }}
        >
          ● Family run · Open every day, 8 to 8
        </div>
        <h1
          id="wordmark"
          className="editorial reveal"
          style={{
            fontSize: "clamp(62px, 14.5vw, 200px)",
            margin: 0,
            color: "var(--text)",
            ["--d" as string]: "240ms",
            textShadow: "0 1px 0 rgba(0,0,0,0.4), 0 30px 60px rgba(0,0,0,0.5)",
          }}
        >
          {BRAND_DISPLAY}
        </h1>
        <div
          className="reveal"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 14,
            color: "var(--text)",
            ["--d" as string]: "360ms",
          }}
        >
          <IconStripLight size={84} color="var(--accent)" />
          <span
            className="mono"
            style={{ color: "var(--muted)", letterSpacing: "0.34em" }}
          >
            Hand Wash
          </span>
          <IconStripLight size={84} color="var(--accent)" />
        </div>
        <p
          className="reveal"
          style={{
            marginTop: 30,
            maxWidth: 470,
            fontSize: "clamp(14.5px, 2.4vw, 17px)",
            lineHeight: 1.6,
            color: "var(--muted)",
            ["--d" as string]: "520ms",
            fontStyle: "italic",
            fontFamily: "var(--font-display)",
          }}
        >
          Two buckets. One mitt for the body, one for the wheels. Top down,
          straight lines, never circles. That is the whole difference and it
          is the whole job.
        </p>
        <a
          href={PHONE_HREF}
          className="reveal rule-amber"
          style={{
            marginTop: 40,
            padding: "16px 26px",
            background: "var(--surface)",
            color: "var(--ink)",
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            fontWeight: 600,
            borderRadius: 2,
            minHeight: 48,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            ["--d" as string]: "680ms",
            boxShadow: "0 14px 34px rgba(0,0,0,0.45)",
          }}
        >
          Tap to call · {PHONE_DISPLAY}
        </a>
      </div>

      {/* Bottom dateline */}
      <div
        style={{
          position: "relative",
          padding: "0 24px 26px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 8,
          color: "var(--muted)",
          zIndex: 2,
        }}
      >
        <span className="mono">{ADDRESS}</span>
        <span className="mono">Issue No. 19 · Summer ’26</span>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   WHAT YOU GET ·editorial cover-feature on what hand wash actually means.
   ──────────────────────────────────────────────────────────────────────── */
function TheWork() {
  return (
    <section
      id="what-you-get"
      className="paper"
      style={{
        padding: "104px 24px 88px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <ChapterHead label="What You Get" folio="01" />
        <article style={{ marginTop: 56, fontSize: "clamp(17px, 2vw, 19px)", lineHeight: 1.68 }}>
          <Dropcap letter="T" />
          <p className="reveal" style={{ margin: 0, color: "var(--ink)" }}>
            here is no tunnel here. No spinning brushes. No conveyor. I wash
            your car by hand the way it is supposed to be washed, with fresh
            foam, clean water, and a separate mitt for the wheels so
            yesterday’s brake dust never touches your paint. If your hood is
            black, you will see your face in it when I am done. If it is not,
            you will still see the sky. Pull up. You can wait while I work or
            come back when it is done.
          </p>
        </article>

        {/* Photo plate: the craft, framed like a magazine feature image */}
        <figure
          className="reveal"
          style={{
            margin: "52px 0 0",
            border: "1px solid rgba(26,23,20,0.35)",
            padding: 10,
            background: "#fff",
            boxShadow: "0 18px 44px rgba(26,23,20,0.14)",
            ["--d" as string]: "160ms",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/bay-foam-sponge.jpg"
            alt="A foam-loaded wash sponge held up in front of a black car door covered in suds"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "3 / 2",
              objectFit: "cover",
            }}
            loading="lazy"
          />
          <figcaption
            className="mono"
            style={{
              padding: "12px 4px 4px",
              color: "var(--ink-soft)",
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span>Fresh foam, every car</span>
            <span style={{ color: "var(--accent-ink)" }}>Fig. 01</span>
          </figcaption>
        </figure>

        <div
          className="reveal"
          style={{
            marginTop: 44,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 26,
            ["--d" as string]: "220ms",
          }}
        >
          <TrustBlock
            icon={<IconTwoBucket size={36} color="var(--ink)" />}
            head="Two Buckets"
            body="One for paint, one for wheels. Never crossed."
          />
          <TrustBlock
            icon={<IconFoldedMitt size={36} color="var(--ink)" />}
            head="Chenille on the body"
            body="Plush split-fiber mitt. Never a brush, never a sponge."
          />
          <TrustBlock
            icon={<IconBeadTrio size={36} color="var(--ink)" />}
            head="Wax or sealant on request"
            body="Carnauba paste for the deep look, sealant for the long haul."
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   PASS VIDEO BAND ·full-bleed scroll-coupled wipe footage.
   Currently a graded still + placeholder copy until the on-site shoot lands.
   ──────────────────────────────────────────────────────────────────────── */
function PassVideoBand() {
  return (
    <section
      aria-label="The pass"
      style={{
        position: "relative",
        height: "70svh",
        minHeight: 420,
        background: "var(--bg)",
        overflow: "hidden",
      }}
    >
      {/* Real footage: gloved hand working foam across a dark hood. Poster
          img beneath covers reduced-motion + slow loads; the loop is ~1MB. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/wash-loop-poster.jpg"
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
        loading="lazy"
      />
      <video
        className="band-video"
        src="/img/wash-loop.mp4"
        poster="/img/wash-loop-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: [
            "linear-gradient(180deg, rgba(11,10,8,0.92) 0%, rgba(11,10,8,0.32) 24%, rgba(11,10,8,0.32) 76%, rgba(11,10,8,0.95) 100%)",
            "linear-gradient(95deg, rgba(232,106,44,0.08) 0%, transparent 45%)",
          ].join(", "),
        }}
      />
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .band-video { display: none; }
        }
      `}</style>
      <div
        style={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 24px",
          textAlign: "center",
        }}
      >
        <span className="mono" style={{ color: "var(--accent-glow)" }}>
          The pass · vertical, top to bottom, every time
        </span>
        <p
          className="editorial reveal"
          style={{
            margin: "18px 0 0",
            fontSize: "clamp(28px, 5vw, 56px)",
            color: "var(--text)",
            fontStyle: "italic",
            maxWidth: 760,
            lineHeight: 1.06,
          }}
        >
          Straight lines, soft hands.<br />The towel never circles, the paint
          never swirls.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   THE PASS ·the four-step process as a magazine feature spread.
   ──────────────────────────────────────────────────────────────────────── */
function ThePass() {
  const steps = [
    {
      n: "02·I",
      icon: <IconRinseArc size={40} color="var(--ink)" />,
      head: "Rinse",
      body: "Cool water, top to bottom. Loose dirt off before the mitt ever touches the paint.",
    },
    {
      n: "02·II",
      icon: <IconFoamCannon size={40} color="var(--ink)" />,
      head: "Foam",
      body: "pH-neutral soap from the cannon. It sits a minute and loosens the dirt so the mitt is not grinding it in.",
    },
    {
      n: "02·III",
      icon: <IconFoldedMitt size={40} color="var(--ink)" />,
      head: "Mitt",
      body: "Chenille on the body, separate mitt on the wheels. Straight passes, never circles.",
    },
    {
      n: "02·IV",
      icon: <IconVerticalPass size={40} color="var(--ink)" />,
      head: "Dry",
      body: "Plush microfiber, folded, vertical. Pull, don't push. The car holds its own shine.",
    },
  ];
  return (
    <section
      id="how-we-wash"
      className="paper"
      style={{ padding: "104px 24px", position: "relative" }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <ChapterHead label="How We Wash" folio="02" />
        <article style={{ marginTop: 48, fontSize: "clamp(17px, 2vw, 19px)", lineHeight: 1.68 }}>
          <Dropcap letter="O" />
          <p className="reveal" style={{ margin: 0, color: "var(--ink)" }}>
            rder is the trick. Skip the rinse and the mitt drags grit across
            your clear coat. Skip the foam and the soap cannot lift what is
            already stuck. Skip the dry and the water spots settle in. So we
            do it in order, every time.
          </p>
        </article>
        {/* Editorial photo strip: the pass, photographed */}
        <div
          className="reveal"
          style={{
            marginTop: 52,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 18,
            ["--d" as string]: "140ms",
          }}
        >
          <PassPlate
            src="/img/pass-rinse-bay.jpg"
            alt="Foam being rinsed off a car under the strip lights"
            caption="The rinse"
            fig="02·a"
          />
          <PassPlate
            src="/img/pass-foam-wheel.jpg"
            alt="A dark car and its wheel completely covered in thick white foam"
            caption="Foam does the heavy lifting"
            fig="02·b"
          />
          <PassPlate
            src="/img/pass-dry-towel.jpg"
            alt="A folded microfiber towel mid pass on black paint"
            caption="The dry, pulled not pushed"
            fig="02·c"
            position="0% 45%"
          />
        </div>

        <ol
          style={{
            marginTop: 48,
            padding: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 0,
            borderTop: "1px solid rgba(26,23,20,0.18)",
          }}
        >
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="reveal"
              style={{
                padding: "26px 22px 26px 0",
                borderBottom: "1px solid rgba(26,23,20,0.18)",
                borderRight:
                  i < steps.length - 1
                    ? "1px solid rgba(26,23,20,0.18)"
                    : "none",
                paddingLeft: i === 0 ? 0 : 22,
                ["--d" as string]: `${i * 80}ms`,
              }}
            >
              <span className="mono" style={{ color: "var(--accent-ink)" }}>
                {s.n}
              </span>
              <div style={{ marginTop: 16 }}>{s.icon}</div>
              <h3
                className="editorial"
                style={{
                  marginTop: 18,
                  fontSize: 30,
                  color: "var(--ink)",
                  letterSpacing: "-0.015em",
                }}
              >
                {s.head}
              </h3>
              <p
                style={{
                  marginTop: 10,
                  color: "var(--ink-soft2)",
                  fontSize: 15,
                  lineHeight: 1.55,
                }}
              >
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   THE CARD ·pricing as an editorial rate card on a single sheet of paper.
   ──────────────────────────────────────────────────────────────────────── */
function TheCard() {
  // [PLACEHOLDER] ·confirm with Shamar before printing
  const lines = [
    { name: "Hand Wash", note: "Exterior, two-bucket, hand-dried.", price: "$35" },
    {
      name: "Hand Wash + Interior",
      note: "Add vacuum, wipe-down, glass.",
      price: "$55",
    },
    {
      name: "Full Detail",
      note: "Inside and out, deep clean. By appointment.",
      price: "$140",
    },
    {
      name: "Wax (Carnauba)",
      note: "Hand-applied. Add to any wash.",
      price: "+$25",
    },
    {
      name: "Sealant",
      note: "Six-month gloss + bead. Add to any wash.",
      price: "+$45",
    },
  ];
  return (
    <section
      id="prices"
      className="paper"
      style={{ padding: "104px 24px", position: "relative" }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <ChapterHead label="Prices" folio="03" />
        <p
          className="reveal mono"
          style={{
            marginTop: 28,
            color: "var(--ink-soft)",
            letterSpacing: "0.22em",
          }}
        >
          Plain rates · Cash App · Zelle · Cash · Tips welcome
        </p>
        <ul
          style={{
            margin: "44px 0 0",
            padding: 0,
            listStyle: "none",
            borderTop: "1px solid rgba(26,23,20,0.18)",
          }}
        >
          {lines.map((l, i) => (
            <li
              key={l.name}
              className="reveal rule-amber"
              style={{
                padding: "26px 0",
                borderBottom: "1px solid rgba(26,23,20,0.18)",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                alignItems: "baseline",
                gap: 22,
                ["--d" as string]: `${i * 60}ms`,
                position: "relative",
                cursor: "default",
              }}
            >
              <div>
                <h3
                  className="editorial"
                  style={{ fontSize: 30, color: "var(--ink)", letterSpacing: "-0.015em" }}
                >
                  {l.name}
                </h3>
                <p
                  style={{
                    marginTop: 6,
                    color: "var(--ink-soft)",
                    fontSize: 14.5,
                    lineHeight: 1.5,
                  }}
                >
                  {l.note}
                </p>
              </div>
              <div
                className="editorial"
                style={{
                  fontSize: 38,
                  color: "var(--ink)",
                  fontStyle: "italic",
                  letterSpacing: "-0.02em",
                }}
              >
                {l.price}
              </div>
            </li>
          ))}
        </ul>

        <div
          className="reveal"
          style={{
            marginTop: 48,
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
          }}
        >
          <span className="mono" style={{ color: "var(--ink-soft2)" }}>
            The dry is included, always.
          </span>
          <span className="mono" style={{ color: "var(--ink-soft)" }}>
            Call to confirm. Prices can change with size and condition.
          </span>
        </div>

        {/* The questions customers always ask, answered plain */}
        <dl
          className="reveal"
          style={{
            marginTop: 44,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: 0,
            borderTop: "1px solid rgba(26,23,20,0.18)",
            ["--d" as string]: "120ms",
          }}
        >
          {[
            ["Need an appointment?", "No. Pull up for a wash. Details are by appointment."],
            ["Can I wait in the car?", "Wait in it or step out. Your call."],
            ["Raining?", "Call first."],
            ["How do I pay?", "Cash App, Zelle, or cash. Tips welcome."],
          ].map(([q, a], i) => (
            <div
              key={q}
              style={{
                padding: "20px 18px 20px 0",
                paddingLeft: i === 0 ? 0 : 18,
                borderBottom: "1px solid rgba(26,23,20,0.18)",
                borderRight: i < 3 ? "1px solid rgba(26,23,20,0.18)" : "none",
              }}
            >
              <dt
                className="editorial"
                style={{ fontSize: 19, color: "var(--ink)", letterSpacing: "-0.01em" }}
              >
                {q}
              </dt>
              <dd
                style={{
                  margin: "8px 0 0",
                  fontSize: 14.5,
                  lineHeight: 1.55,
                  color: "var(--ink-soft2)",
                }}
              >
                {a}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   THE BLOCK ·sense of place.
   ──────────────────────────────────────────────────────────────────────── */
function TheBlock() {
  return (
    <section
      id="where-we-at"
      className="paper"
      style={{ padding: "104px 24px", position: "relative" }}
    >
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <ChapterHead label="Where We At" folio="04" />
        <div
          style={{
            marginTop: 56,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 40,
            alignItems: "start",
          }}
        >
          <div className="reveal">
            <IconBlockMap size={48} color="var(--ink)" />
            <h3
              className="editorial"
              style={{
                marginTop: 18,
                fontSize: 36,
                color: "var(--ink)",
                letterSpacing: "-0.02em",
              }}
            >
              635 South 19th Street
            </h3>
            <p
              style={{
                marginTop: 14,
                color: "var(--ink-soft2)",
                fontSize: 16,
                lineHeight: 1.65,
              }}
            >
              Right off 18th Avenue, in the West Ward. Pull up, no
              appointment needed for a wash.
            </p>
            <CurbClock />
          </div>
          <div
            className="reveal"
            style={{
              ["--d" as string]: "180ms",
              border: "1px solid rgba(26,23,20,0.18)",
              padding: 8,
              background: "#0b0a08",
              aspectRatio: "4 / 3",
            }}
          >
            <iframe
              title="Map"
              src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
              style={{
                width: "100%",
                height: "100%",
                border: 0,
                filter: "grayscale(0.4) contrast(1.05)",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────
   THE HAND-BACK ·contact and booking, phone enormous.
   ──────────────────────────────────────────────────────────────────────── */
function TheHandBack() {
  return (
    <section
      id="call"
      style={{
        position: "relative",
        background: "var(--bg)",
        padding: "120px 24px 96px",
        overflow: "hidden",
      }}
    >
      {/* Night-bay atmosphere: amber steam, wet brick, work after dark */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/handback-night.jpg"
        alt=""
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 38%",
          filter: "brightness(0.75) saturate(0.92)",
        }}
        loading="lazy"
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, var(--bg) 0%, rgba(11,10,8,0.55) 30%, rgba(11,10,8,0.6) 70%, var(--bg) 100%)",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, var(--bg) 0%, transparent 28%, transparent 72%, var(--bg) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          maxWidth: 1080,
          margin: "0 auto",
          textAlign: "center",
          color: "var(--text)",
        }}
      >
        <h2 className="mono" style={{ color: "var(--accent)", margin: 0, fontWeight: 600 }}>
          Call or Text
        </h2>
        <div
          className="reveal"
          style={{
            marginTop: 36,
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
          }}
        >
          <IconKeyDrop size={56} color="var(--accent-glow)" />
          <span className="mono" style={{ color: "var(--muted)" }}>
            Pull up or call ahead. Your choice.
          </span>
        </div>
        <a
          href={PHONE_HREF}
          className="editorial reveal"
          style={{
            display: "block",
            marginTop: 36,
            fontSize: "clamp(48px, 11vw, 120px)",
            color: "var(--text)",
            letterSpacing: "-0.02em",
            lineHeight: 1.05,
            ["--d" as string]: "200ms",
          }}
        >
          {PHONE_DISPLAY}
        </a>
        <div
          className="reveal"
          style={{
            marginTop: 28,
            display: "flex",
            gap: 14,
            justifyContent: "center",
            flexWrap: "wrap",
            ["--d" as string]: "340ms",
          }}
        >
          <a
            href={PHONE_HREF}
            style={{
              padding: "16px 24px",
              background: "var(--surface)",
              color: "var(--ink)",
              fontFamily: "var(--font-mono)",
              fontSize: 12.5,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
              minHeight: 48,
              display: "inline-flex",
              alignItems: "center",
              borderRadius: 2,
            }}
          >
            Tap to call
          </a>
          <a
            href={SMS_HREF}
            style={{
              padding: "16px 24px",
              border: "1px solid rgba(242,237,226,0.3)",
              color: "var(--text)",
              fontFamily: "var(--font-mono)",
              fontSize: 12.5,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 600,
              minHeight: 48,
              display: "inline-flex",
              alignItems: "center",
              borderRadius: 2,
            }}
          >
            Or text
          </a>
        </div>
        <p
          className="reveal"
          style={{
            marginTop: 36,
            color: "var(--muted)",
            fontSize: 14,
            lineHeight: 1.6,
            ["--d" as string]: "440ms",
            fontStyle: "italic",
            fontFamily: "var(--font-display)",
          }}
        >
          Hands in the soap most of the day. If I don't pick up, text me, I
          hit back quick.
        </p>
      </div>
    </section>
  );
}

function Colophon() {
  return (
    <footer
      style={{
        padding: "44px 24px 56px",
        background: "var(--bg)",
        color: "var(--muted)",
        borderTop: "1px solid rgba(242,237,226,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          flexWrap: "wrap",
          gap: 24,
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              color: "var(--accent)",
            }}
          >
            <IconFolioS size={22} />
            <span className="mono" style={{ color: "var(--text)" }}>
              Shamar's Hand Wash
            </span>
          </div>
          <p
            style={{
              marginTop: 10,
              maxWidth: 420,
              fontSize: 13.5,
              lineHeight: 1.6,
              color: "var(--muted)",
            }}
          >
            635 South 19th Street, Newark NJ. Open every day, 8 AM to 8 PM.
            Out there later some nights. Call first and pull up.
          </p>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="mono" style={{ color: "var(--muted)" }}>
            Every day · 8 AM to 8 PM
          </div>
          <div
            className="mono"
            style={{ marginTop: 6, color: "var(--accent)" }}
          >
            Cash App · Zelle · Cash · Tips welcome
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────── chrome ─────────────────────── */
function ChapterHead({ label, folio }: { label: string; folio: string }) {
  return (
    <div
      className="reveal"
      style={{
        display: "flex",
        alignItems: "baseline",
        gap: 22,
        flexWrap: "wrap",
      }}
    >
      <span className="mono" style={{ color: "var(--accent-ink)" }}>
        {folio}
      </span>
      <h2
        className="chapter-head"
        style={{
          margin: 0,
          fontSize: "clamp(40px, 6vw, 64px)",
          letterSpacing: "0.04em",
          lineHeight: 1,
        }}
      >
        {label}
      </h2>
    </div>
  );
}

function PassPlate({
  src,
  alt,
  caption,
  fig,
  position,
}: {
  src: string;
  alt: string;
  caption: string;
  fig: string;
  position?: string;
}) {
  return (
    <figure
      className="bead-lift"
      style={{
        margin: 0,
        border: "1px solid rgba(26,23,20,0.3)",
        padding: 8,
        background: "#fff",
        boxShadow: "0 12px 30px rgba(26,23,20,0.1)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        style={{
          display: "block",
          width: "100%",
          aspectRatio: "4 / 5",
          objectFit: "cover",
          objectPosition: position ?? "center",
        }}
        loading="lazy"
      />
      <figcaption
        className="mono"
        style={{
          padding: "10px 2px 2px",
          color: "var(--ink-soft)",
          display: "flex",
          justifyContent: "space-between",
          gap: 10,
        }}
      >
        <span>{caption}</span>
        <span style={{ color: "var(--accent-ink)" }}>Fig. {fig}</span>
      </figcaption>
    </figure>
  );
}

function TrustBlock({
  icon,
  head,
  body,
}: {
  icon: React.ReactNode;
  head: string;
  body: string;
}) {
  return (
    <div
      className="bead-lift"
      style={{
        padding: "26px 22px",
        background: "rgba(26,23,20,0.04)",
        border: "1px solid rgba(26,23,20,0.1)",
      }}
    >
      {icon}
      <h3
        className="editorial"
        style={{
          marginTop: 16,
          fontSize: 22,
          color: "var(--ink)",
          letterSpacing: "-0.01em",
        }}
      >
        {head}
      </h3>
      <p
        style={{
          marginTop: 8,
          color: "var(--ink-soft2)",
          fontSize: 14.5,
          lineHeight: 1.55,
        }}
      >
        {body}
      </p>
    </div>
  );
}
