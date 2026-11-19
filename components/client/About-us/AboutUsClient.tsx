"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Mukta, Yatra_One } from "next/font/google";
import "./about-us.css";

/* ------------------------------------------------------------------ */
/* Fonts                                                               */
/* Mukta  → clean, modern Devanagari for the reading text              */
/* Yatra One → expressive Devanagari display face for headings         */
/* ------------------------------------------------------------------ */
const bodyFont = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const headingFont = Yatra_One({
  subsets: ["devanagari", "latin"],
  weight: "400",
  display: "swap",
});

const introduction = [
  "भक्ति योग फाउण्डेशन नेपाल सनातन वैदिक ज्ञान",
  "आध्यात्मिक साधना, योग, ध्यान, संस्कार, शिक्षा, स्वास्थ्य, गौसेवा,",
  "गुरुकुल, मानव सेवा, धर्म जागरण, संस्कृति संरक्षण तथा",
  "वातावरण संरक्षणलाई एकीकृत गर्दै सम्पूर्ण मानव जातिको",
  "कल्याणका लागि समर्पित आध्यात्मिक एवं सामाजिक संस्था हो।",
  "वि.सं. २०७३ साल श्रीकृष्ण जन्माष्टमीको पावन अवसरमा",
  "स्थापित यस फाउण्डेशनले आध्यात्मिक जागृतिद्वारा मानव आत्माको कल्याण,",
  "वैदिक संस्कारद्वारा चरित्र निर्माण, शिक्षाद्वारा ज्ञानको विस्तार, सेवाद्वारा मानव",
  "उत्थान तथा प्रकृति र गौसंरक्षणद्वारा सनातन जीवनदर्शनको संरक्षण गर्ने दीर्घकालीन संकल्प लिएको छ।",
  "फाउण्डेशनको मूल भावना हो—",
  "<<आत्माको जागरणदेखि समाजको उत्थानसम्म, संस्कारदेखि संस्कृतिको संरक्षणसम्म र",
  "मानव सेवादेखि समस्त जीवप्रतिको करुणासम्म—समग्र कल्याणको अभियान।>>",
];

/* Lines from this index onward (the "core spirit" + quote) get an accent. */
const ACCENT_FROM_INDEX = 9;

const INITIAL_PARAGRAPHS = 2;
const MAX_VISIBLE_LINES = 9;

/* Typography: generous leading so Devanagari matras and conjuncts breathe. */
const LINE_HEIGHT = 2.15;
const PARAGRAPH_GAP = "0.5rem";

const lineStyle: CSSProperties = {
  margin: 0,
  fontFamily: bodyFont.style.fontFamily,
  fontSize: "clamp(1.2rem, 1.05rem + 0.7vw, 1.75rem)",
  fontWeight: 400,
  lineHeight: LINE_HEIGHT,
  letterSpacing: 0, // never track Devanagari; it breaks conjuncts
  textShadow: "0 2px 20px rgba(0, 0, 0, 0.55)",
};

const accentLineStyle: CSSProperties = {
  ...lineStyle,
  fontWeight: 600,
  color: "#f3d28b",
};

const headingStyle: CSSProperties = {
  fontFamily: headingFont.style.fontFamily,
  fontWeight: 400,
  lineHeight: 1.5,
  letterSpacing: 0,
};

export default function AboutUsClient() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [measurements, setMeasurements] = useState({
    initialHeight: 0,
    fullHeight: 0,
    windowHeight: 0,
  });

  const [travelled, setTravelled] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  const { initialHeight, fullHeight, windowHeight } = measurements;

  const scrollDistance = Math.max(0, fullHeight - initialHeight);

  /* Respect the user's reduced-motion setting for the background zoom. */
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  const measureStory = useCallback(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track) return;

    const paragraphs = Array.from(track.children) as HTMLElement[];

    if (!paragraphs.length) return;

    const gap = parseFloat(getComputedStyle(track).rowGap) || 0;

    // Real height of the first `count` paragraphs, including the gaps.
    // Using measured heights (not a fixed line height) keeps this correct
    // when a long line wraps onto two rows on small screens.
    const heightOf = (count: number) => {
      const used = paragraphs.slice(0, count);
      return (
        used.reduce((total, paragraph) => total + paragraph.offsetHeight, 0) +
        gap * Math.max(0, used.length - 1)
      );
    };

    // Initial view displays the first two paragraphs.
    const initial = heightOf(INITIAL_PARAGRAPHS);

    // The moving window shows about nine lines, but never taller than
    // ~58% of the screen so the heading and text always fit together.
    const maxByLines = heightOf(MAX_VISIBLE_LINES);
    const maxByScreen = window.innerHeight * 0.58;
    const maxWindow = Math.max(initial, Math.min(maxByLines, maxByScreen));

    const full = track.scrollHeight;

    setMeasurements((old) => {
      const next = {
        initialHeight: initial,
        fullHeight: full,
        windowHeight: maxWindow,
      };

      if (
        Math.abs(old.initialHeight - next.initialHeight) < 1 &&
        Math.abs(old.fullHeight - next.fullHeight) < 1 &&
        Math.abs(old.windowHeight - next.windowHeight) < 1
      ) {
        return old;
      }

      return next;
    });

    // Keep the scene pinned until the last text reaches the viewport.
    section.style.height = `${
      window.innerHeight + Math.max(0, full - initial)
    }px`;
  }, []);

  useEffect(() => {
    let frame = 0;
    let cancelled = false;

    const updateScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const sectionTop = section.getBoundingClientRect().top;
        const nextTravelled = Math.min(
          scrollDistance,
          Math.max(0, -sectionTop),
        );

        setTravelled((old) =>
          Math.abs(old - nextTravelled) > 0.5 ? nextTravelled : old,
        );
      });
    };

    const refresh = () => {
      if (cancelled) return;
      measureStory();
      updateScroll();
    };

    refresh();

    window.addEventListener("scroll", updateScroll, {
      passive: true,
    });
    window.addEventListener("resize", refresh);

    const observer = new ResizeObserver(refresh);

    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);

    // Re-measure once the web font has loaded: a new font changes the
    // height of every line.
    document.fonts?.ready.then(refresh);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", refresh);
      observer.disconnect();
    };
  }, [measureStory, scrollDistance]);

  // First, grow the visible area from two lines to nine.
  const visibleHeight = Math.min(windowHeight, initialHeight + travelled);

  // Once the window is full, move the text upward.
  // This makes room for new lines while older lines disappear.
  const translateDistance = Math.max(
    0,
    travelled - Math.max(0, windowHeight - initialHeight),
  );

  // Soft fade where lines leave the top of the window.
  const topFade = Math.min(translateDistance, 56);
  const fadeMask = `linear-gradient(to bottom, transparent 0, #000 ${topFade}px, #000 100%)`;

  // Background keeps zooming in as you scroll through the story.
  const zoomProgress =
    scrollDistance > 0 ? Math.min(1, travelled / scrollDistance) : 0;

  const backgroundZoom = reduceMotion ? 1.04 : 1.04 + zoomProgress * 0.14;

  return (
    <main id="about-us" className={`about-page ${bodyFont.className}`}>
      <section
        ref={sectionRef}
        className="spiritual-story"
        aria-label="About us"
      >
        <div className="spiritual-sticky">
          <div
            className="spiritual-background"
            style={{
              transform: `scale(${backgroundZoom})`,
              willChange: "transform",
            }}
          />

          <div className="spiritual-overlay" />

          <div className="spiritual-content">
            <header className="spiritual-title-area">
              <h1 className="spiritual-heading" style={headingStyle}>
                हाम्रो परिचय
              </h1>
            </header>

            <div
              ref={viewportRef}
              className="spiritual-text-viewport"
              style={{
                height: `${Math.max(0, visibleHeight)}px`,
                overflow: "hidden",
                WebkitMaskImage: fadeMask,
                maskImage: fadeMask,
              }}
            >
              <div
                ref={trackRef}
                className="spiritual-copy"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  rowGap: PARAGRAPH_GAP,
                  transform: `translate3d(0, -${translateDistance}px, 0)`,
                  willChange: "transform",
                }}
              >
                {introduction.map((line, index) => (
                  <p
                    className="spiritual-line"
                    key={index}
                    style={
                      index >= ACCENT_FROM_INDEX ? accentLineStyle : lineStyle
                    }
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-next-section">
        <p className="next-eyebrow">अनन्त यात्रा</p>
        <br />

        <h2 style={headingStyle}>आफु भित्रको यात्रा खोज्नुहोस्</h2>

        <p>सचेतना, करुणा, प्रज्ञा र अझ शान्तिपूर्ण जीवनशैली तर्फको यात्रा।</p>
      </section>
    </main>
  );
}
