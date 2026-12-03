
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title =
  "YB and Inetum Partner to Launch 'YB Bowl', a Brand-New Shared Immersive Venue Concept";

const description =
  "The collaboration merges Inetum's LED dome infrastructure with YB's spatial content production to create customizable, 360-degree environments for fan engagement, live entertainment, and brand activations.";

const pageUrl =
  "https://www.ybvr.com/press/yb-inetum-yb-bowl";

const imageUrl =
  "/media/press/yb-inetum-yb-bowl.webp";

export const metadata: Metadata = {
  title,
  description,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title,
    description,
    type: "article",
    siteName: "YB",
    url: pageUrl,
    images: [
      {
        url: `https://www.ybvr.com${imageUrl}`,
        width: 1648,
        height: 928,
        alt: "YB Bowl immersive venue concept",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`https://www.ybvr.com${imageUrl}`],
  },
};

export default function YBInetumPressRelease() {
  return (
    <main className="yb-bowl-press">
      <style>{`
        .yb-bowl-press {
          --press-coral: #FF654F;
          --press-paper: #F3F0EA;
          --press-dark: #151515;

          width: 100%;
          background: var(--press-paper);
          color: var(--press-dark);
          font-family: inherit;
          overflow: hidden;
        }

        .yb-bowl-press * {
          box-sizing: border-box;
        }

        /* HERO */

        .yb-bowl-press .press-hero {
          position: relative;
          padding: 170px 7vw 85px;
          color: #FFFFFF;

          background:
            linear-gradient(
              110deg,
              rgba(10, 10, 16, 0.96),
              rgba(22, 16, 35, 0.72),
              rgba(28, 17, 40, 0.45)
            ),
            url("/media/press/Background.png"),
            linear-gradient(
              125deg,
              #151515 0%,
              #282044 55%,
              #AD4F69 100%
            );

          background-size: cover;
          background-position: center;
          border-bottom: 4px solid var(--press-coral);
        }

        .yb-bowl-press .press-hero-inner {
          max-width: 1280px;
          margin: 0 auto;
        }

        .yb-bowl-press .press-label {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .yb-bowl-press .press-label-dot {
          display: inline-block;
          width: 9px;
          height: 9px;
          background: var(--press-coral);
          border-radius: 50%;
        }

        .yb-bowl-press .press-hero h1 {
          max-width: 1120px;
          margin: 0;
          font-family: inherit;
          font-size: clamp(42px, 5.2vw, 82px);
          font-weight: 500;
          line-height: 1.04;
          letter-spacing: -0.045em;
          color: #FFFFFF;
        }

        .yb-bowl-press .press-hero h1 span {
          color: #FF806D;
        }

        .yb-bowl-press .press-subtitle {
          max-width: 900px;
          margin: 30px 0 0;
          font-size: clamp(18px, 1.65vw, 25px);
          line-height: 1.5;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.82);
        }

        /* MAIN IMAGE */

        .yb-bowl-press .press-image-section {
          max-width: 1440px;
          margin: 0 auto;
          padding: 48px 6vw 0;
        }

        .yb-bowl-press .press-image-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
          border-radius: 5px;
          background: #191919;
        }

        .yb-bowl-press .press-image {
          display: block;
          width: 100%;
          height: auto;
        }

        .yb-bowl-press .press-image-caption {
          margin-top: 12px;
          font-size: 12px;
          line-height: 1.5;
          color: #77736D;
        }

        /* ARTICLE */

        .yb-bowl-press .press-article {
          max-width: 930px;
          margin: 0 auto;
          padding: 65px 40px 90px;
        }

        .yb-bowl-press .press-article p {
          margin: 0 0 25px;
          font-size: 18px;
          line-height: 1.75;
          font-weight: 400;
          color: #343434;
        }

        .yb-bowl-press .press-article .press-lead {
          font-size: 23px;
          line-height: 1.55;
          font-weight: 500;
          color: #151515;
        }

        /* QUOTES */

        .yb-bowl-press .press-quote {
          position: relative;
          margin: 48px 0;
          padding: 35px 36px;
          border-left: 3px solid var(--press-coral);
          background: #E8E4DD;
        }

        .yb-bowl-press .press-quote-mark {
          display: block;
          height: 50px;
          color: var(--press-coral);
          font-size: 95px;
          font-weight: 500;
          line-height: 1;
        }

        .yb-bowl-press .press-quote p {
          margin: 0 0 24px;
          font-size: clamp(21px, 2.15vw, 29px);
          font-weight: 500;
          line-height: 1.45;
          letter-spacing: -0.02em;
          color: #151515;
        }

        .yb-bowl-press .press-quote cite {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 14px;
          font-style: normal;
          color: #66615B;
        }

        .yb-bowl-press .press-quote cite strong {
          color: #151515;
          font-weight: 600;
          font-size: 16px;
        }

        /* CTA */

        .yb-bowl-press .press-cta {
          display: inline-flex;
          align-items: center;
          gap: 22px;
          margin-top: 18px;
          padding: 18px 26px;
          border-radius: 3px;
          background: #151515;
          color: #FFFFFF;
          font-size: 15px;
          text-decoration: none;
          transition: background 180ms ease;
        }

        .yb-bowl-press .press-cta:hover {
          background: #383838;
        }

        .yb-bowl-press .press-cta:focus-visible {
          outline: 3px solid var(--press-coral);
          outline-offset: 4px;
        }

        /* ABOUT YB */

        .yb-bowl-press .press-about {
          background: #171717;
          color: #FFFFFF;
          padding: 75px 7vw 85px;
        }

        .yb-bowl-press .press-about-inner {
          max-width: 850px;
          margin: 0 auto;
        }

        .yb-bowl-press .press-about-label {
          color: #FF806D;
          margin-bottom: 18px;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .yb-bowl-press .press-about h2 {
          margin: 0 0 28px;
          font-family: inherit;
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 500;
          letter-spacing: -0.04em;
          line-height: 1.05;
        }

        .yb-bowl-press .press-about p {
          margin: 0 0 20px;
          font-size: 17px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.73);
        }

        .yb-bowl-press .press-about-link {
          display: inline-block;
          margin-top: 15px;
          color: #FFFFFF;
          text-decoration: none;
          border-bottom: 1px solid var(--press-coral);
          padding-bottom: 5px;
          font-size: 16px;
        }

        /* RESPONSIVE */

        @media (max-width: 768px) {
          .yb-bowl-press .press-hero {
            padding: 130px 6vw 55px;
          }

          .yb-bowl-press .press-hero h1 {
            font-size: clamp(34px, 8vw, 54px);
          }

          .yb-bowl-press .press-label {
            font-size: 10px;
            margin-bottom: 24px;
          }

          .yb-bowl-press .press-subtitle {
            font-size: 17px;
            margin-top: 23px;
          }

          .yb-bowl-press .press-image-section {
            padding: 24px 5vw 0;
          }

          .yb-bowl-press .press-article {
            padding: 38px 6vw 60px;
          }

          .yb-bowl-press .press-article p {
            font-size: 16px;
            line-height: 1.65;
          }

          .yb-bowl-press .press-article .press-lead {
            font-size: 20px;
          }

          .yb-bowl-press .press-quote {
            margin: 34px 0;
            padding: 25px 22px;
          }

          .yb-bowl-press .press-quote p {
            font-size: 21px;
          }

          .yb-bowl-press .press-about {
            padding: 55px 6vw;
          }

          .yb-bowl-press .press-about p {
            font-size: 16px;
          }
        }
      `}</style>

      {/* PRESS RELEASE HERO */}

      <header className="press-hero">
        <div className="press-hero-inner">
          <div className="press-label">
            <span className="press-label-dot" />
            For immediate release
          </div>

          <h1>
            YB and Inetum Partner to Launch{" "}
            <span>&apos;YB Bowl&apos;</span>, a Brand-New Shared
            Immersive Venue Concept
          </h1>

          <p className="press-subtitle">
            {description}
          </p>
        </div>
      </header>

      {/* MAIN IMAGE */}

      <section
        className="press-image-section"
        aria-label="YB Bowl concept image"
      >
        <figure style={{ margin: 0 }}>
          <div className="press-image-wrapper">
            <Image
              src={imageUrl}
              alt="YB Bowl shared immersive venue concept featuring curved LED displays and a collective spatial experience."
              width={1648}
              height={928}
              priority
              sizes="(max-width: 768px) 90vw, 1280px"
              className="press-image"
            />
          </div>

          <figcaption className="press-image-caption">
            YB Bowl — Shared immersive venue concept.
            Concept visualization.
          </figcaption>
        </figure>
      </section>

      {/* PRESS RELEASE CONTENT */}

      <article className="press-article">
        <p className="press-lead">
          YB, the global immersive technology and content
          production company, and Inetum, a European leader
          in digital services, announced a strategic
          collaboration to launch ‘YB Bowl’. The tech is
          designed to bring immersive experiences beyond
          the headset, allowing audiences to step inside
          the experiences together.
        </p>

        <p>
          The partnership merges Inetum&apos;s expertise in
          engineering, LED infrastructure, and technical
          integration with YB&apos;s spatial content
          production capabilities. Together, the companies
          will develop turnkey commercial installations
          across the sports, entertainment, culture, and
          experiential marketing sectors.
        </p>

        <p>
          ‘YB Bowl’ transforms physical spaces into dynamic
          environments where audiences can collectively
          experience sports, live entertainment, and
          branded storytelling. The concept provides
          organizations with a powerful new tool to extend
          fan engagement beyond traditional flat screens
          through tailored, interactive physical
          experiences.
        </p>

        {/* HECTOR PRIETO QUOTE */}

        <blockquote className="press-quote">
          <span
            className="press-quote-mark"
            aria-hidden="true"
          >
            “
          </span>

          <p>
            YB Bowl marks a new era for our spatial
            storytelling ambitions, bringing immersive
            experiences into physical spaces where fans
            can feel the moment together.
          </p>

          <p>
            We are incredibly proud to partner with Inetum
            for this next phase of our venture. By pairing
            our premium content and streaming expertise
            with Inetum’s world-class infrastructure, we
            are creating unforgettable ways for fans to
            engage with the sports they love, while giving
            brands a powerful new way to connect with
            their audiences.
          </p>

          <cite>
            <strong>Héctor Prieto</strong>
            CEO of YB
          </cite>
        </blockquote>

        <p>
          Utilizing curved LED displays and spatial
          audiovisuals, ‘YB Bowl’ surrounds audiences with
          high-definition environments, translating the
          intimacy of a VR headset into a collective
          experience.
        </p>

        <p>
          The solution is highly adaptable, configuring
          from 180 to 360 degrees with dimensions and
          capacities tailored to each specific venue.
          Built for both indoor and outdoor settings,
          ‘YB Bowl’ can support temporary activations at
          sporting events, fan zones and brand launches,
          as well as permanent installations in
          entertainment and cultural venues.
        </p>

        <p>
          Content capabilities range from sports highlights
          and behind-the-scenes access to live event
          coverage, branded storytelling, and interactive
          environments.
        </p>

        <p>
          Beyond the immediate audience experience,
          ‘YB Bowl’ creates a new physical asset for
          brands, rights holders, and venue operators
          to monetize.
        </p>

        <p>
          The customizable design allows organizations to
          pair the spatial content inside the dome with
          external LED displays. These outer surfaces can
          be leveraged for high-visibility sponsorships,
          advertising, and dynamic brand activations.
          This flexibility gives organizations the ability
          to tailor the dome to specific events and
          audiences while offering sponsors a novel,
          high-impact way to connect with fans.
        </p>

        <p>
          Through this agreement, Inetum will provide
          the dome infrastructure, including engineering,
          LED systems, audiovisual integration, and
          technical deployment. YB will lead the creative
          development and production of the spatial
          content and experiences. For live event
          applications, YB’s proprietary real-time
          streaming technology will power the content
          delivery.
        </p>

        {/* ALFONSO CANTALAPIEDRA QUOTE */}

        <blockquote className="press-quote">
          <span
            className="press-quote-mark"
            aria-hidden="true"
          >
            “
          </span>

          <p>
            The future of media and entertainment lies in
            creating experiences that audiences can share,
            not just consume.
          </p>

          <p>
            This collaboration with YB brings together two
            highly complementary strengths: excellence
            in immersive content creation and the
            engineering expertise needed to deliver these
            experiences at scale. Together, we are driving
            a new generation of shared spatial experiences
            that transform how audiences engage with
            sports, entertainment and brands.
          </p>

          <cite>
            <strong>Alfonso Cantalapiedra</strong>
            Head of Media &amp; Entertainment
          </cite>
        </blockquote>

        <p>
          The two companies are currently advancing
          commercial opportunities for 2027 and will
          establish a permanent demonstration showroom
          at YB Studios&apos; future facilities in
          Valladolid, Spain.
        </p>

        <p>
          Find out more about how YB brings audiences
          closer to the moments that matter.
        </p>

        <Link href="/" className="press-cta">
          Discover YB
          <span aria-hidden="true">↗</span>
        </Link>
      </article>

      {/* ABOUT YB */}

      <section className="press-about">
        <div className="press-about-inner">
          <div className="press-about-label">
            Company information
          </div>

          <h2>About YB</h2>

          <p>
            YB is a global immersive media company bringing
            together content, production, technology,
            live experiences, and distribution across
            sport, music, culture, and entertainment.
            Through YB Sports, YB Studios, and YB Tech,
            the company works across the immersive media
            value chain, from partnerships and creative
            development through production, technology,
            platforms, and distribution. YB also develops
            and operates immersive experiences including
            Xtadium, Xtadium Music, and CultVRe.
          </p>

          <p>
            Formerly known as YBVR, YB has spent nearly
            a decade developing immersive technology
            and creating live and on-demand experiences
            with partners across the global sports,
            entertainment, culture, and technology
            industries.
          </p>

          <Link href="/" className="press-about-link">
            www.ybvr.com
          </Link>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const title =
  "YB and Inetum Partner to Launch 'YB Bowl', a Brand-New Shared Immersive Venue Concept";

const description =
  "The collaboration merges Inetum's LED dome infrastructure with YB's spatial content production to create customizable, 360-degree environments for fan engagement, live entertainment, and brand activations.";

const pageUrl =
  "https://www.ybvr.com/press/yb-inetum-yb-bowl";

const imageUrl = "/media/yb-bowl/brand.png";

export const metadata: Metadata = {
  title,
  description,

  alternates: {
    canonical: pageUrl,
  },

  openGraph: {
    title,
    description,
    type: "article",
    siteName: "YB",
    url: pageUrl,
    images: [
      {
        url: `https://www.ybvr.com${imageUrl}`,
        width: 1648,
        height: 928,
        alt: "YB Bowl immersive venue concept",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`https://www.ybvr.com${imageUrl}`],
  },
};

export default function YBInetumPressRelease() {
  return (
    <main className="yb-bowl-press">
      <style>{`
        .yb-bowl-press {
          --press-coral: #FF654F;
          --press-paper: #F3F0EA;
          --press-dark: #151515;

          width: 100%;
          background: var(--press-paper);
          color: var(--press-dark);
          font-family: inherit;
          overflow: hidden;
        }

        .yb-bowl-press * {
          box-sizing: border-box;
        }

        /* HERO */

        .yb-bowl-press .press-hero {
          position: relative;
          padding: 170px 7vw 85px;
          color: #FFFFFF;

          background:
            linear-gradient(
              110deg,
              rgba(10, 10, 16, 0.96),
              rgba(22, 16, 35, 0.72),
              rgba(28, 17, 40, 0.45)
            ),
            url("/media/press/Background.png"),
            linear-gradient(
              125deg,
              #151515 0%,
              #282044 55%,
              #AD4F69 100%
            );

          background-size: cover;
          background-position: center;
          border-bottom: 4px solid var(--press-coral);
        }

        .yb-bowl-press .press-hero-inner {
          max-width: 1280px;
          margin: 0 auto;
        }

        .yb-bowl-press .press-label {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 32px;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .yb-bowl-press .press-label-dot {
          display: inline-block;
          width: 9px;
          height: 9px;
          background: var(--press-coral);
          border-radius: 50%;
        }

        .yb-bowl-press .press-hero h1 {
          max-width: 1120px;
          margin: 0;
          font-family: inherit;
          font-size: clamp(42px, 5.2vw, 82px);
          font-weight: 500;
          line-height: 1.04;
          letter-spacing: -0.045em;
          color: #FFFFFF;
        }

        .yb-bowl-press .press-hero h1 span {
          color: #FF806D;
        }

        .yb-bowl-press .press-subtitle {
          max-width: 900px;
          margin: 30px 0 0;
          font-size: clamp(18px, 1.65vw, 25px);
          line-height: 1.5;
          font-weight: 400;
          color: rgba(255, 255, 255, 0.82);
        }

        /* MAIN IMAGE */

        .yb-bowl-press .press-image-section {
          max-width: 1440px;
          margin: 0 auto;
          padding: 48px 6vw 0;
        }

        .yb-bowl-press .press-image-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
          border-radius: 5px;
          background: #191919;
        }

        .yb-bowl-press .press-image {
          display: block;
          width: 100%;
          height: auto;
        }

        .yb-bowl-press .press-image-caption {
          margin-top: 12px;
          font-size: 12px;
          line-height: 1.5;
          color: #77736D;
        }

        /* ARTICLE */

        .yb-bowl-press .press-article {
          max-width: 930px;
          margin: 0 auto;
          padding: 65px 40px 90px;
        }

        .yb-bowl-press .press-article p {
          margin: 0 0 25px;
          font-size: 18px;
          line-height: 1.75;
          font-weight: 400;
          color: #343434;
        }

        .yb-bowl-press .press-article .press-lead {
          font-size: 23px;
          line-height: 1.55;
          font-weight: 500;
          color: #151515;
        }

        /* QUOTES */

        .yb-bowl-press .press-quote {
          position: relative;
          margin: 48px 0;
          padding: 35px 36px;
          border-left: 3px solid var(--press-coral);
          background: #E8E4DD;
        }

        .yb-bowl-press .press-quote-mark {
          display: block;
          height: 50px;
          color: var(--press-coral);
          font-size: 95px;
          font-weight: 500;
          line-height: 1;
        }

        .yb-bowl-press .press-quote p {
          margin: 0 0 24px;
          font-size: clamp(21px, 2.15vw, 29px);
          font-weight: 500;
          line-height: 1.45;
          letter-spacing: -0.02em;
          color: #151515;
        }

        .yb-bowl-press .press-quote cite {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 14px;
          font-style: normal;
          color: #66615B;
        }

        .yb-bowl-press .press-quote cite strong {
          color: #151515;
          font-weight: 600;
          font-size: 16px;
        }

        /* CTA */

        .yb-bowl-press .press-cta {
          display: inline-flex;
          align-items: center;
          gap: 22px;
          margin-top: 18px;
          padding: 18px 26px;
          border-radius: 3px;
          background: #151515;
          color: #FFFFFF;
          font-size: 15px;
          text-decoration: none;
          transition: background 180ms ease;
        }

        .yb-bowl-press .press-cta:hover {
          background: #383838;
        }

        .yb-bowl-press .press-cta:focus-visible {
          outline: 3px solid var(--press-coral);
          outline-offset: 4px;
        }

        /* ABOUT YB */

        .yb-bowl-press .press-about {
          background: #171717;
          color: #FFFFFF;
          padding: 75px 7vw 85px;
        }

        .yb-bowl-press .press-about-inner {
          max-width: 850px;
          margin: 0 auto;
        }

        .yb-bowl-press .press-about-label {
          color: #FF806D;
          margin-bottom: 18px;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .yb-bowl-press .press-about h2 {
          margin: 0 0 28px;
          font-family: inherit;
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 500;
          letter-spacing: -0.04em;
          line-height: 1.05;
        }

        .yb-bowl-press .press-about p {
          margin: 0 0 20px;
          font-size: 17px;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.73);
        }

        .yb-bowl-press .press-about-link {
          display: inline-block;
          margin-top: 15px;
          color: #FFFFFF;
          text-decoration: none;
          border-bottom: 1px solid var(--press-coral);
          padding-bottom: 5px;
          font-size: 16px;
        }

        /* RESPONSIVE */

        @media (max-width: 768px) {
          .yb-bowl-press .press-hero {
            padding: 130px 6vw 55px;
          }

          .yb-bowl-press .press-hero h1 {
            font-size: clamp(34px, 8vw, 54px);
          }

          .yb-bowl-press .press-label {
            font-size: 10px;
            margin-bottom: 24px;
          }

          .yb-bowl-press .press-subtitle {
            font-size: 17px;
            margin-top: 23px;
          }

          .yb-bowl-press .press-image-section {
            padding: 24px 5vw 0;
          }

          .yb-bowl-press .press-article {
            padding: 38px 6vw 60px;
          }

          .yb-bowl-press .press-article p {
            font-size: 16px;
            line-height: 1.65;
          }

          .yb-bowl-press .press-article .press-lead {
            font-size: 20px;
          }

          .yb-bowl-press .press-quote {
            margin: 34px 0;
            padding: 25px 22px;
          }

          .yb-bowl-press .press-quote p {
            font-size: 21px;
          }

          .yb-bowl-press .press-about {
            padding: 55px 6vw;
          }

          .yb-bowl-press .press-about p {
            font-size: 16px;
          }
        }
      `}</style>

      {/* PRESS RELEASE HERO */}

      <header className="press-hero">
        <div className="press-hero-inner">
          <div className="press-label">
            <span className="press-label-dot" />
            For immediate release
          </div>

          <h1>
            YB and Inetum Partner to Launch{" "}
            <span>&apos;YB Bowl&apos;</span>, a Brand-New Shared
            Immersive Venue Concept
          </h1>

          <p className="press-subtitle">
            {description}
          </p>
        </div>
      </header>

      {/* MAIN IMAGE */}

      <section
        className="press-image-section"
        aria-label="YB Bowl concept image"
      >
        <figure style={{ margin: 0 }}>
          <div className="press-image-wrapper">
            <Image
              src={imageUrl}
              alt="YB Bowl shared immersive venue concept featuring curved LED displays and a collective spatial experience."
              width={1648}
              height={928}
              priority
              sizes="(max-width: 768px) 90vw, 1280px"
              className="press-image"
            />
          </div>

          <figcaption className="press-image-caption">
            YB Bowl — Shared immersive venue concept.
            Concept visualization.
          </figcaption>
        </figure>
      </section>

      {/* PRESS RELEASE CONTENT */}

      <article className="press-article">
        <p className="press-lead">
          YB, the global immersive technology and content
          production company, and Inetum, a European leader
          in digital services, announced a strategic
          collaboration to launch ‘YB Bowl’. The tech is
          designed to bring immersive experiences beyond
          the headset, allowing audiences to step inside
          the experiences together.
        </p>

        <p>
          The partnership merges Inetum&apos;s expertise in
          engineering, LED infrastructure, and technical
          integration with YB&apos;s spatial content
          production capabilities. Together, the companies
          will develop turnkey commercial installations
          across the sports, entertainment, culture, and
          experiential marketing sectors.
        </p>

        <p>
          ‘YB Bowl’ transforms physical spaces into dynamic
          environments where audiences can collectively
          experience sports, live entertainment, and
          branded storytelling. The concept provides
          organizations with a powerful new tool to extend
          fan engagement beyond traditional flat screens
          through tailored, interactive physical
          experiences.
        </p>

        {/* HECTOR PRIETO QUOTE */}

        <blockquote className="press-quote">
          <span
            className="press-quote-mark"
            aria-hidden="true"
          >
            “
          </span>

          <p>
            YB Bowl marks a new era for our spatial
            storytelling ambitions, bringing immersive
            experiences into physical spaces where fans
            can feel the moment together.
          </p>

          <p>
            We are incredibly proud to partner with Inetum
            for this next phase of our venture. By pairing
            our premium content and streaming expertise
            with Inetum’s world-class infrastructure, we
            are creating unforgettable ways for fans to
            engage with the sports they love, while giving
            brands a powerful new way to connect with
            their audiences.
          </p>

          <cite>
            <strong>Héctor Prieto</strong>
            CEO of YB
          </cite>
        </blockquote>

        <p>
          Utilizing curved LED displays and spatial
          audiovisuals, ‘YB Bowl’ surrounds audiences with
          high-definition environments, translating the
          intimacy of a VR headset into a collective
          experience.
        </p>

        <p>
          The solution is highly adaptable, configuring
          from 180 to 360 degrees with dimensions and
          capacities tailored to each specific venue.
          Built for both indoor and outdoor settings,
          ‘YB Bowl’ can support temporary activations at
          sporting events, fan zones and brand launches,
          as well as permanent installations in
          entertainment and cultural venues.
        </p>

        <p>
          Content capabilities range from sports highlights
          and behind-the-scenes access to live event
          coverage, branded storytelling, and interactive
          environments.
        </p>

        <p>
          Beyond the immediate audience experience,
          ‘YB Bowl’ creates a new physical asset for
          brands, rights holders, and venue operators
          to monetize.
        </p>

        <p>
          The customizable design allows organizations to
          pair the spatial content inside the dome with
          external LED displays. These outer surfaces can
          be leveraged for high-visibility sponsorships,
          advertising, and dynamic brand activations.
          This flexibility gives organizations the ability
          to tailor the dome to specific events and
          audiences while offering sponsors a novel,
          high-impact way to connect with fans.
        </p>

        <p>
          Through this agreement, Inetum will provide
          the dome infrastructure, including engineering,
          LED systems, audiovisual integration, and
          technical deployment. YB will lead the creative
          development and production of the spatial
          content and experiences. For live event
          applications, YB’s proprietary real-time
          streaming technology will power the content
          delivery.
        </p>

        {/* ALFONSO CANTALAPIEDRA QUOTE */}

        <blockquote className="press-quote">
          <span
            className="press-quote-mark"
            aria-hidden="true"
          >
            “
          </span>

          <p>
            The future of media and entertainment lies in
            creating experiences that audiences can share,
            not just consume.
          </p>

          <p>
            This collaboration with YB brings together two
            highly complementary strengths: excellence
            in immersive content creation and the
            engineering expertise needed to deliver these
            experiences at scale. Together, we are driving
            a new generation of shared spatial experiences
            that transform how audiences engage with
            sports, entertainment and brands.
          </p>

          <cite>
            <strong>Alfonso Cantalapiedra</strong>
            Head of Media &amp; Entertainment
          </cite>
        </blockquote>

        <p>
          The two companies are currently advancing
          commercial opportunities for 2027 and will
          establish a permanent demonstration showroom
          at YB Studios&apos; future facilities in
          Valladolid, Spain.
        </p>

        <p>
          Find out more about how YB brings audiences
          closer to the moments that matter.
        </p>

        <Link href="/" className="press-cta">
          Discover YB
          <span aria-hidden="true">↗</span>
        </Link>
      </article>

      {/* ABOUT YB */}

      <section className="press-about">
        <div className="press-about-inner">
          <div className="press-about-label">
            Company information
          </div>

          <h2>About YB</h2>

          <p>
            YB is a global immersive media company bringing
            together content, production, technology,
            live experiences, and distribution across
            sport, music, culture, and entertainment.
            Through YB Sports, YB Studios, and YB Tech,
            the company works across the immersive media
            value chain, from partnerships and creative
            development through production, technology,
            platforms, and distribution. YB also develops
            and operates immersive experiences including
            Xtadium, Xtadium Music, and CultVRe.
          </p>

          <p>
            Formerly known as YBVR, YB has spent nearly
            a decade developing immersive technology
            and creating live and on-demand experiences
            with partners across the global sports,
            entertainment, culture, and technology
            industries.
          </p>

          <Link href="/" className="press-about-link">
            www.ybvr.com
          </Link>
        </div>
      </section>
    </main>
  );
}
