import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const REQUEST = "Hi, is the black one available, and can it come to Ikeja?";
const SCENE_SECONDS = 3.5;

const SCENES = [
  {
    id: "conversation",
    index: "01",
    nav: "Conversations",
    module: "Conversations",
    title: "The enquiry arrives on the thread",
    body: "A WhatsApp message is the start of the work. This illustration does not send a reply.",
    status: "No reply sent",
    rows: [
      { label: "From", value: "Amaka O. · WhatsApp" },
      { label: "Message", value: REQUEST },
    ],
  },
  {
    id: "customer",
    index: "02",
    nav: "Customers",
    module: "Customers",
    title: "Context stays next to the thread",
    body: "The name and place come from the message. This is not a verified identity match, and no purchase history is claimed.",
    status: "Illustrative context · Not verified",
    rows: [
      { label: "Name on the thread", value: "Amaka O." },
      { label: "Place named", value: "Ikeja, from the message" },
      { label: "Earlier purchases", value: "Not shown" },
    ],
  },
  {
    id: "product",
    index: "03",
    nav: "Products",
    module: "Products",
    title: "The catalogue is consulted",
    body: "The black variant can sit beside the request. Asking for an item does not make it stock.",
    status: "Availability check required",
    rows: [
      { label: "Item named", value: "Black variant" },
      { label: "Stock figure", value: "Not shown" },
      { label: "Price", value: "Not shown" },
    ],
  },
  {
    id: "order",
    index: "04",
    nav: "Orders",
    module: "Orders",
    title: "A draft is prepared",
    body: "The same request can be held as a draft. A draft is not an order the business has confirmed, and nothing is created here.",
    status: "Draft · Awaiting confirmation",
    rows: [
      { label: "What is drafted", value: "Black variant · Ikeja named" },
      { label: "Order number", value: "None issued" },
      { label: "Order status", value: "Not completed" },
    ],
  },
  {
    id: "payment",
    index: "05",
    nav: "Orders",
    module: "Orders · transfer review",
    title: "The transfer stays a claim",
    body: "In the product, a person can record a bank-transfer claim. An owner or admin later reviews it. A claim or a screenshot is not settlement.",
    status: "Transfer claim pending verification",
    rows: [
      { label: "What is recorded", value: "A transfer claim" },
      { label: "Bank confirmation", value: "Not shown" },
      { label: "Who can review", value: "Owner or admin, after an independent check" },
    ],
  },
  {
    id: "task",
    index: "06",
    nav: "Tasks",
    module: "Tasks",
    title: "A person still has the next step",
    body: "The follow-up is an open task. It is not marked done, and delivery is not promised.",
    status: "Human review required",
    rows: [
      { label: "Task", value: "Review the Ikeja enquiry" },
      { label: "Task status", value: "Open" },
      { label: "Delivery", value: "Not confirmed" },
    ],
  },
  {
    id: "workspace",
    index: "07",
    nav: "Workspace",
    module: "Connected workspace",
    title: "The work stays in one place",
    body: "Conversation, customer, catalogue, draft, transfer claim and task can stay connected. Sensitive decisions remain with a person.",
    status: "Nothing in this film was executed",
    rows: [
      { label: "Conversations", value: "Enquiry held · no reply sent" },
      { label: "Products", value: "Availability check required" },
      { label: "Orders", value: "Draft and unverified transfer" },
      { label: "Tasks", value: "Open human review" },
    ],
  },
] as const;

const RAIL = ["Conversations", "Customers", "Products", "Orders", "Tasks"] as const;

function readReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function SceneBody({ scene }: { scene: (typeof SCENES)[number] }) {
  return (
    <>
      <p className="mkt-kicker">{scene.module}</p>
      <h3>{scene.title}</h3>
      <p className="mkt-film-copy">{scene.body}</p>
      <dl>
        {scene.rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mkt-film-status">
        <span>Status</span>
        {scene.status}
      </p>
    </>
  );
}

export function ProductFilmSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const intentRef = useRef<"play" | "pause">("pause");
  const [reduced, setReduced] = useState(readReducedMotion);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scene = SCENES[sceneIndex] ?? SCENES[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section || reduced) return;

    const scenes = stage.querySelectorAll<HTMLElement>("[data-film-scene]");
    const progress = stage.querySelector<HTMLElement>("[data-film-progress]");
    let pausedByLeave = false;

    const ctx = gsap.context(() => {
      gsap.set(scenes, { autoAlpha: 0, y: 8 });
      gsap.set(scenes[0], { autoAlpha: 1, y: 0 });
      if (progress) gsap.set(progress, { scaleX: 0, transformOrigin: "left center" });

      const timeline = gsap.timeline({
        paused: true,
        onUpdate: () => {
          const raw = timeline.progress() * SCENES.length;
          const next = Math.min(SCENES.length - 1, Math.max(0, Math.floor(raw - 0.0001)));
          setSceneIndex((current) => (current === next ? current : next));
          if (progress) gsap.set(progress, { scaleX: timeline.progress() });
          if (!timeline.isActive() && timeline.progress() === 1) setPlaying(false);
        },
        onComplete: () => {
          intentRef.current = "pause";
          setPlaying(false);
          setSceneIndex(SCENES.length - 1);
        },
      });

      scenes.forEach((panel, index) => {
        const at = index * SCENE_SECONDS;
        timeline.to(panel, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, at);
        if (index > 0) {
          timeline.to(scenes[index - 1], { autoAlpha: 0, y: -8, duration: 0.35, ease: "power2.out" }, at);
        }
        timeline.to(panel, { y: 0, duration: SCENE_SECONDS - 0.4 }, at + 0.4);
      });

      timelineRef.current = timeline;
    }, stage);

    const leave = () => {
      const timeline = timelineRef.current;
      if (!timeline || intentRef.current !== "play") return;
      timeline.pause();
      pausedByLeave = true;
      setPlaying(false);
    };

    const resume = () => {
      const timeline = timelineRef.current;
      if (!timeline || !pausedByLeave || intentRef.current !== "play") return;
      pausedByLeave = false;
      if (timeline.progress() < 1) {
        timeline.play();
        setPlaying(true);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) resume();
      else leave();
    }, { threshold: 0.2 });
    observer.observe(section);

    const onVisibility = () => {
      if (document.hidden) leave();
      else resume();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      timelineRef.current = null;
      intentRef.current = "pause";
      ctx.revert();
    };
  }, [reduced]);

  const play = () => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    if (timeline.progress() === 1) timeline.restart();
    else timeline.play();
    intentRef.current = "play";
    setPlaying(true);
  };

  const pause = () => {
    timelineRef.current?.pause();
    intentRef.current = "pause";
    setPlaying(false);
  };

  const seek = (index: number) => {
    const timeline = timelineRef.current;
    intentRef.current = "pause";
    setPlaying(false);
    setSceneIndex(index);
    if (!timeline) return;
    timeline.pause();
    timeline.seek(index * SCENE_SECONDS + 0.42);
  };

  return (
    <section ref={sectionRef} id="showcase" className="mkt-film" aria-labelledby="showcase-title">
      <div className="mkt-film-fade" aria-hidden="true" />
      <div className="mkt-film-inner">
        <p className="mkt-eyebrow">Product film</p>
        <h2 id="showcase-title">One request, still in one workspace.</h2>
        <p className="mkt-film-lede">
          An illustrative walk through the ABOS modules a business already uses. It is not a recording of a live workspace, and it does not send a message, create an order, or confirm a payment.
        </p>

        {reduced ? (
          <ol className="mkt-film-chapters">
            {SCENES.map((item) => (
              <li key={item.id}>
                <p className="mkt-kicker">{item.index} · {item.module}</p>
                <h3>{item.title}</h3>
                <p className="mkt-film-copy">{item.body}</p>
                <p className="mkt-film-status"><span>Status</span>{item.status}</p>
              </li>
            ))}
          </ol>
        ) : (
          <>
            <div ref={stageRef} className="mkt-film-stage">
              <div className="mkt-film-bar">
                <p>Ada’s Atelier</p>
                <p>Illustrative demonstration</p>
              </div>
              <div className="mkt-film-progress" aria-hidden="true">
                <span data-film-progress="" />
              </div>
              <div className="mkt-film-screen">
                <ol className="mkt-film-rail" aria-hidden="true">
                  {RAIL.map((label) => (
                    <li key={label} className={scene.nav === "Workspace" || label === scene.nav ? "is-active" : undefined}>{label}</li>
                  ))}
                </ol>
                <aside className="mkt-film-thread" aria-hidden="true">
                  <p className="mkt-kicker">Sample thread</p>
                  <p className="mkt-film-who">Amaka O. · WhatsApp</p>
                  <p className="mkt-film-bubble">{REQUEST}</p>
                  <p className="mkt-film-thread-note">Held on the thread. No reply is sent.</p>
                </aside>
                <div className="mkt-film-main">
                  <p className="mkt-film-live" aria-live="polite">
                    Scene {scene.index} of 7. {scene.module}. {scene.status}
                  </p>
                  {SCENES.map((item, index) => (
                    <article
                      key={item.id}
                      data-film-scene=""
                      className={index === 0 ? "is-first" : undefined}
                      aria-hidden={index !== sceneIndex}
                    >
                      <SceneBody scene={item} />
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="mkt-film-controls">
              <button type="button" className="mkt-btn mkt-btn-primary" aria-pressed={playing} onClick={playing ? pause : play}>
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                className="mkt-btn mkt-btn-secondary"
                onClick={() => {
                  const timeline = timelineRef.current;
                  if (!timeline) return;
                  timeline.restart();
                  intentRef.current = "play";
                  setPlaying(true);
                }}
              >
                Replay
              </button>
              <div className="mkt-film-jumps" role="group" aria-label="Film scenes">
                {SCENES.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={index === sceneIndex}
                    aria-label={`Scene ${item.index}, ${item.nav}`}
                    onClick={() => seek(index)}
                  >
                    <span>{item.index}</span>
                    <span>{item.nav}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
