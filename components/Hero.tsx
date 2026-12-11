"use client";
import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { useLenis } from "lenis/react";
import Link from "next/link";

const STAND = "/images/hero-empty-stand.png";
const NECKLACE = "/images/hero-necklace-cutout.png";

/* Resolves once an <img> has fully downloaded and decoded (or failed). */
function whenReady(img: HTMLImageElement | null) {
  if (!img) return Promise.resolve();
  const loaded =
    img.complete && img.naturalWidth > 0
      ? Promise.resolve()
      : new Promise<void>((res) => {
          img.addEventListener("load", () => res(), { once: true });
          img.addEventListener("error", () => res(), { once: true });
        });
  return loaded.then(() => img.decode().catch(() => {}));
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const standImg = useRef<HTMLImageElement>(null);
  const necklaceImg = useRef<HTMLImageElement>(null);
  const [ready, setReady] = useState(false);
  const [loaderGone, setLoaderGone] = useState(false);
  const lenis = useLenis();

  // Ask the browser to fetch both hero images as early as possible
  preload(STAND, { as: "image", fetchPriority: "high" });
  preload(NECKLACE, { as: "image", fetchPriority: "high" });

  // Hold the loader (and the drop animation) until both images are ready.
  // A safety timeout makes sure a slow network never leaves the loader stuck.
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setReady(true);
    };
    Promise.all([
      whenReady(standImg.current),
      whenReady(necklaceImg.current),
    ]).then(finish);
    const t = setTimeout(finish, 10000);
    return () => {
      done = true;
      clearTimeout(t);
    };
  }, []);

  // No scrolling behind the loader
  useEffect(() => {
    if (loaderGone) {
      lenis?.start();
      document.documentElement.style.overflow = "";
    } else {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    }
  }, [loaderGone, lenis]);

  // gentle scroll parallax on the stand + necklace layers
  useEffect(() => {
    const layers = root.current?.querySelectorAll<HTMLElement>(
      ".nh-photo, .nh-necklace",
    );
    if (!layers?.length) return;
    // On mobile the photo sits flush under the navbar, so pushing it down
    // would open a gap above it — keep it still there.
    const mobile = window.matchMedia("(max-width: 760px)");
    let frame = 0;
    const onScroll = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = mobile.matches ? 0 : Math.min(window.scrollY * 0.14, 100);
        layers.forEach(
          (l) => (l.style.transform = `translate3d(0, ${y}px, 0)`),
        );
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    mobile.addEventListener("change", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      mobile.removeEventListener("change", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={root}
      id="home"
      className={`nh-hero${ready ? " is-ready" : ""}`}
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {!loaderGone && (
        <div
          className="nh-loader"
          role="status"
          aria-label="Loading"
          onTransitionEnd={(e) =>
            e.target === e.currentTarget && setLoaderGone(true)
          }
        >
          <img src="/images/logo.png" alt="" className="nh-loader-logo" />
          <span className="nh-loader-word">NITRA</span>
          <span className="nh-loader-bar" />
        </div>
      )}

      <div className="nh-photo" aria-hidden="true">
        <img ref={standImg} src={STAND} alt="" fetchPriority="high" />
      </div>
      <div className="nh-tint" aria-hidden="true" />
      <div className="nh-necklace" aria-hidden="true">
        <img ref={necklaceImg} src={NECKLACE} alt="" fetchPriority="high" />
      </div>
      <div className="nh-shade" aria-hidden="true" />

      <div className="nh-copy">
        <p className="nh-eyebrow">Fine Indian Jewellery</p>
        <h1>
          Some things
          <br />
          <span className="">
            are <em>kept forever</em>
          </span>
        </h1>
        <p className="nh-sub">
          Jewellery for life&rsquo;s most treasured moments &mdash;
          <br />
          handcrafted with heritage, care, and love.
        </p>
        <Link className="nh-cta" href="/shop">
          <span className="nh-cta-label">Explore Collections</span>
          <span className="nh-cta-arrow">
            <svg
              viewBox="0 0 28 10"
              width="18"
              height="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              aria-hidden="true"
            >
              <path d="M0 5h26M22 1l4 4-4 4" />
            </svg>
          </span>
        </Link>
      </div>

      <div className="nh-base" aria-hidden="true">
        <img src="/images/lotus-heading.png" alt="" />
      </div>
    </section>
  );
}

const css = `
@font-face{font-family:"NitraMileast";src:url("/fonts/Mileast.otf") format("opentype");font-weight:400;font-style:normal;font-display:swap}
@font-face{font-family:"NitraMileast";src:url("/fonts/Mileast%20Italic.otf") format("opentype");font-weight:400;font-style:italic;font-display:swap}
.nh-hero{
  --h-gold:#c9a96a;--h-gold-soft:#dcc59a;--h-cream:#f3e8d8;
  --h-display:var(--font-heading,"Fraunces",Georgia,serif);
  --h-italic:var(--font-heading-italic,"NitraMileast",Georgia,serif);
  --h-body:var(--font-sans,var(--font-poppins,"Poppins",system-ui,sans-serif));
  position:relative;display:flex;align-items:center;overflow:hidden;
  height:calc(100svh - var(--nitra-nav-h,0px));min-height:min(760px,100svh);max-height:1000px;
  background:#2a0609;color:var(--h-cream);
}
.nh-hero *{box-sizing:border-box}

/* stand + necklace (same frame so they always line up) */
.nh-photo,.nh-necklace{position:absolute;inset:0;left:1.6vw;right:-1.6vw}
.nh-photo{z-index:0}
.nh-necklace{z-index:1;pointer-events:none}
.nh-photo img,.nh-necklace img{
  display:block;width:100%;height:112%;max-width:none;object-fit:cover;object-position:center 43%;
}
.nh-photo img{animation:nh-hero-arrive 1.8s cubic-bezier(.2,.7,.2,1) both}
/* the necklace drop */
.nh-necklace img{
  will-change:transform;transform-origin:68% 42%;
  animation:nh-necklace-arrive 2.6s cubic-bezier(.33,.75,.35,1) .35s both;
}
.nh-tint{
  position:absolute;inset:0;z-index:0;pointer-events:none;mix-blend-mode:multiply;
  background:
    radial-gradient(120% 90% at 70% 40%,transparent 35%,rgba(26,3,6,.55) 100%),
    linear-gradient(0deg,rgba(58,8,14,.82) 0%,rgba(58,8,14,.5) 24%,rgba(58,8,14,.12) 50%,transparent 65%),
    rgba(70,8,16,.22);
}
.nh-shade{
  position:absolute;inset:0;z-index:2;pointer-events:none;
  background:linear-gradient(90deg,rgba(22,2,5,.82) 0%,rgba(22,2,5,.5) 30%,rgba(22,2,5,0) 58%);
}

/* copy */
.nh-copy{position:relative;z-index:3;margin:-2vh 0 0 7vw;animation:nh-copy-arrive 1s .25s both}
.nh-eyebrow{
  display:flex;align-items:center;gap:28px;margin:0 0 clamp(18px,3vh,30px);
  color:var(--h-gold-soft);font-family:var(--h-body);font-size:clamp(10px,.78vw,12.5px);font-weight:400;
  letter-spacing:.34em;text-transform:uppercase;
}
.nh-eyebrow::after{content:"";width:66px;height:1px;background:linear-gradient(90deg,var(--h-gold),transparent)}
.nh-copy h1{
  margin:0;font-family:var(--h-display);font-size:clamp(52px,5.7vw,112px);font-weight:400;
  line-height:1;letter-spacing:-.018em;color:var(--h-cream);white-space:nowrap;
}
.nh-copy h1{font-synthesis:none}
.nh-copy h1 .nh-l2{display:inline-block;font-family:var(--h-italic)!important;font-style:italic!important;font-weight:400!important}
.nh-copy h1 em{font-family:var(--h-italic)!important;
  font-style:italic;font-weight:400;padding-right:.06em;
  background:linear-gradient(180deg,#e6cfa3 10%,#b8905a 95%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
}
.nh-sub{
  margin:clamp(22px,3.6vh,36px) 0 clamp(26px,4.4vh,44px);color:rgba(243,232,216,.78);
  font-family:var(--h-body);font-size:clamp(13px,1vw,16px);font-weight:300;line-height:1.8;
}

/* CTA */
.nh-cta{
  position:relative;display:inline-flex;align-items:center;gap:18px;overflow:hidden;
  padding:5px 5px 5px clamp(20px,1.7vw,28px);border-radius:999px;text-decoration:none;
  background:linear-gradient(135deg,#f0dcae 0%,#cfa766 48%,#a87d43 100%);
  box-shadow:inset 0 0 0 1px rgba(255,244,214,.55),0 10px 26px rgba(8,0,2,.45),0 0 0 5px rgba(201,169,106,.12);
  color:#2a0609;font-family:var(--h-body);font-size:clamp(12px,.92vw,14.5px);font-weight:500;letter-spacing:.05em;
  transition:box-shadow .5s,transform .5s;
}
.nh-cta::after{
  content:"";position:absolute;inset:0;transform:translateX(-120%);
  background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.55) 50%,transparent 65%);
  transition:transform .9s cubic-bezier(.2,.7,.2,1);
}
.nh-cta:hover{
  transform:translateY(-2px);
  box-shadow:inset 0 0 0 1px rgba(255,244,214,.7),0 20px 42px rgba(8,0,2,.5),0 0 0 8px rgba(201,169,106,.18);
}
.nh-cta:hover::after{transform:translateX(120%)}
.nh-cta:focus-visible{outline:1px solid var(--h-gold-soft);outline-offset:6px}
.nh-cta-label,.nh-cta-arrow{position:relative;z-index:1}
.nh-cta-arrow{
  display:grid;place-items:center;border-radius:50%;background:#2a0609;color:var(--h-gold-soft);
  width:clamp(34px,2.6vw,42px);height:clamp(34px,2.6vw,42px);
}
.nh-cta-arrow svg{transition:transform .4s}
.nh-cta:hover .nh-cta-arrow svg{transform:translateX(4px)}

/* bottom gold line + lotus */
.nh-base{
  position:absolute;left:1%;right:1%;bottom:3.6%;z-index:3;display:flex;align-items:center;gap:8px;
  color:var(--h-gold);pointer-events:none;
}
.nh-base::before,.nh-base::after{content:"";flex:1;height:1px;background:rgba(201,169,106,.5)}
.nh-base img{display:block;width:auto;height:44px;object-fit:contain}

@keyframes nh-hero-arrive{from{transform:scale(1.055)}to{transform:scale(1)}}
@keyframes nh-copy-arrive{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes nh-necklace-arrive{from{transform:translate3d(0,-112vh,0)}to{transform:translate3d(0,0,0)}}

/* intro loader — animations below stay paused until .is-ready */
.nh-hero:not(.is-ready) .nh-photo img,
.nh-hero:not(.is-ready) .nh-necklace img,
.nh-hero:not(.is-ready) .nh-copy{animation-play-state:paused}
.nh-loader{
  position:fixed;inset:0;z-index:200;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;
  background:#fbf3ec;transition:opacity .6s ease,visibility .6s;
}
.nh-hero.is-ready .nh-loader{opacity:0;visibility:hidden;pointer-events:none}
.nh-loader-logo{width:44px;height:52px;object-fit:contain;animation:nh-loader-pulse 1.6s ease-in-out infinite}
.nh-loader-word{font-family:var(--font-serif,Georgia,serif);font-weight:700;font-size:20px;letter-spacing:.3em;color:#3a2112;margin-right:-.3em}
.nh-loader-bar{position:relative;width:120px;height:1px;margin-top:6px;overflow:hidden;background:rgba(189,135,57,.25)}
.nh-loader-bar::after{content:"";position:absolute;inset:0;width:40%;background:#bd8739;animation:nh-loader-slide 1.1s ease-in-out infinite}
@keyframes nh-loader-pulse{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes nh-loader-slide{from{transform:translateX(-100%)}to{transform:translateX(250%)}}

@media (max-width:1100px){
  .nh-copy{margin-left:6vw}
  .nh-copy h1{font-size:clamp(46px,5.4vw,80px)}
}
@media (max-width:760px){
  .nh-hero{align-items:flex-end;height:max(calc(100svh - var(--nitra-nav-h,0px)),780px);max-height:none}
  /* stand + necklace in the top half, text clear below */
  .nh-photo,.nh-necklace{inset:auto;top:0;left:-84vw;right:auto;width:190vw;height:107vw}
  .nh-photo{-webkit-mask-image:linear-gradient(180deg,#000 72%,transparent 100%);mask-image:linear-gradient(180deg,#000 72%,transparent 100%)}
  .nh-photo img,.nh-necklace img{height:100%}
  .nh-shade{background:linear-gradient(0deg,rgba(22,2,5,.88),rgba(22,2,5,.25) 62%,transparent)}
  .nh-copy{margin:0 7vw 12vh}
  .nh-copy h1{font-size:clamp(44px,13vw,66px)}
  .nh-sub br{display:none}
  .nh-base{bottom:3%}
  .nh-base img{height:38px}
}
@media (prefers-reduced-motion:reduce){
  .nh-photo img,.nh-necklace img,.nh-copy{animation:none}
  .nh-loader-logo,.nh-loader-bar::after{animation:none}
}
`;
