import { useEffect, useRef, useState } from "react";

const DESCRIPTION =
  "Product film with sample data: a customer asks about a perfume on WhatsApp, ABOS replies from stock, the owner creates the order, a person verifies the payment, stock updates, and the day's tasks and analytics follow.";

function narrowScreen() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function holdAutoplay() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return reduced || connection?.saveData === true;
}

export function ProductFilmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [narrow, setNarrow] = useState(() => typeof window !== "undefined" && narrowScreen());
  const [hold, setHold] = useState(() => typeof window !== "undefined" && holdAutoplay());
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const wantPlay = useRef(false);

  useEffect(() => {
    const width = window.matchMedia("(max-width: 767px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setNarrow(width.matches);
      setHold(holdAutoplay());
    };
    sync();
    width.addEventListener("change", sync);
    motion.addEventListener("change", sync);
    return () => {
      width.removeEventListener("change", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const src = narrow ? "/film/abos-film-mobile.mp4" : "/film/abos-film-desktop.mp4";
    if (video.getAttribute("src") !== src) {
      video.pause();
      video.setAttribute("src", src);
      video.load();
      setPlaying(false);
      setProgress(0);
      setFailed(false);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry || hold || failed) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
        if (!wantPlay.current) return;
        void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        video.pause();
        setPlaying(false);
      }
    }, { threshold: [0, 0.35, 1] });

    if (!hold) wantPlay.current = true;
    observer.observe(video);

    const onHide = () => {
      if (document.hidden) {
        video.pause();
        setPlaying(false);
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onHide);
    };
  }, [narrow, hold, failed]);

  const play = () => {
    const video = videoRef.current;
    if (!video || failed) return;
    wantPlay.current = true;
    void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  const pause = () => {
    wantPlay.current = false;
    videoRef.current?.pause();
    setPlaying(false);
  };

  const replay = () => {
    const video = videoRef.current;
    if (!video || failed) return;
    video.currentTime = 0;
    wantPlay.current = true;
    void video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };

  const poster = narrow ? "/film/abos-film-mobile-poster.jpg" : "/film/abos-film-desktop-poster.jpg";

  return (
    <section ref={sectionRef} id="showcase" className="mkt-film" aria-labelledby="showcase-title">
      <div className="mkt-film-inner mkt-reel">
        <p className="mkt-eyebrow">See ABOS in motion</p>
        <h2 id="showcase-title">One conversation. Every business move connected.</h2>
        <p className="mkt-reel-copy">
          See how ABOS connects customer conversations, products, orders, payment review and daily business work — while people stay in control.
        </p>
        <p className="mkt-reel-sample">Sample data</p>

        <div className={narrow ? "mkt-reel-frame is-mobile" : "mkt-reel-frame"}>
          <p className="mkt-reel-sr">{DESCRIPTION}</p>
          {failed ? (
            <img src={poster} alt="" className="mkt-reel-fallback" />
          ) : (
            <video
              ref={videoRef}
              className="mkt-reel-video"
              muted
              playsInline
              loop
              preload="none"
              poster={poster}
              aria-label={DESCRIPTION}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(event) => {
                const node = event.currentTarget;
                if (!node.duration) return;
                setProgress(node.currentTime / node.duration);
              }}
              onError={() => {
                setFailed(true);
                setPlaying(false);
              }}
            />
          )}
          <div className="mkt-reel-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>

        <div className="mkt-reel-controls">
          <button type="button" className="mkt-btn mkt-btn-primary" aria-pressed={playing} onClick={playing ? pause : play} disabled={failed}>
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" className="mkt-btn mkt-btn-secondary" onClick={replay} disabled={failed}>
            Replay
          </button>
          <p className="mkt-reel-state">{failed ? "Film unavailable" : playing ? "Playing" : "Paused"}</p>
        </div>
      </div>
    </section>
  );
}
