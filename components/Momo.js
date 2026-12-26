"use client";
import { useEffect, useRef, useState } from "react";

const gh = "https://github.com/Shiva-sainiiii/";
const loop = ["Listens", "Reads the screen", "Acts", "Checks"];

// har scene: [loop stage, status, screen heading, rows, highlighted row]
const demos = {
  Android: {
    cmd: "Ravi ko follow-up bhejo",
    lead: "A floating buddy on your phone. Say a task in Hinglish and it taps, types and scrolls for you.",
    tags: ["Kotlin", "Accessibility Service", "Gemini", "Groq Whisper"],
    links: [["Android code", gh + "pocketbot"]],
    scenes: [
      [0, "Listening…", "Home", ["Camera", "Gallery", "Chats"], -1],
      [1, "Looking for Chats", "Home", ["Camera", "Gallery", "Chats"], 2],
      [2, "Opening Ravi", "Chats", ["Asha", "Ravi (lead)", "Team"], 1],
      [2, "Typing the message", "Ravi (lead)", ["Kal baat hui thi", "Hi Ravi, any update?", "Send"], 1],
      [2, "Asks before sending", "Send this?", ["Hi Ravi, any update?", "Cancel", "Allow"], 2],
      [3, "Done, message sent", "Ravi (lead)", ["Kal baat hui thi", "Hi Ravi, any update? ✓"], 1],
    ],
  },
  Windows: {
    cmd: "Notepad me aaj ki list likho",
    lead: "The same idea on a PC. Speak or type, and Momo runs Windows and Chrome for you.",
    tags: ["Python", "UI Automation", "OCR", "Gemini", "edge-tts"],
    links: [["Windows code", gh + "pocketbot-window"], ["Get the installer", gh + "pocketbot-window/releases"]],
    scenes: [
      [0, "Listening…", "Desktop", ["Chrome", "Files", "Notepad"], -1],
      [1, "Finding Notepad", "Desktop", ["Chrome", "Files", "Notepad"], 2],
      [2, "Opening Notepad", "Untitled", ["File   Edit   View", "|"], 0],
      [2, "Typing your list", "Untitled", ["1. Call client", "2. Send invoice", "3. Push code"], 2],
      [3, "Done, list is ready", "Untitled", ["1. Call client", "2. Send invoice", "3. Push code ✓"], 2],
    ],
  },
};

export default function Momo() {
  const [os, setOs] = useState("Android");
  const [i, setI] = useState(0);
  const [play, setPlay] = useState(true);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);
  const d = demos[os];
  const [stage, status, title, rows, hit] = d.scenes[i];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlay(false);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!play || !seen) return;
    const t = setTimeout(() => setI((n) => (n + 1) % d.scenes.length), i ? 1900 : 2600);
    return () => clearTimeout(t);
  }, [i, play, seen, d]);

  return (
    <section id="momo" className="sec wall chalk">
      <div className="split mo">
        <div>
          <span className="mk">AI agent project</span>
          <h2 className="d mo-h">Momo</h2>
          <p className="lead">{d.lead}</p>
          <div className="mo-tabs" role="group" aria-label="Platform">
            {Object.keys(demos).map((k) => (
              <button key={k} className={`btn sm${k === os ? " dk" : ""}`} aria-pressed={k === os} onClick={() => { setOs(k); setI(0); }}>{k}</button>
            ))}
          </div>
          <div className="mo-tags">{d.tags.map((x) => <span key={x} className="sticker">{x}</span>)}</div>
          <div className="row-btns">{d.links.map(([l, h]) => <a key={l} className="btn dk" href={h} target="_blank" rel="noreferrer">{l} ↗</a>)}</div>
        </div>
        <div ref={ref}>
          <div className={`mo-dev ${os}`} aria-hidden="true">
            <div className="mo-bar">{title}</div>
            <div className="mo-rows">
              {rows.map((r, k) => <div key={os + i + k} className={`mo-row${k === hit ? " hit" : ""}`} style={{ "--k": k }}>{r}</div>)}
            </div>
            <div className="mo-bot" style={{ transform: `translateY(${hit < 0 ? 0 : (hit - 2) * 62}px)` }}>
              <svg viewBox="0 0 48 48"><path fill="#FFF4E0" d="M24 8c3 4 16 10 17 21 1 9-7 12-17 12S6 38 7 29C8 18 21 12 24 8z" /><g fill="#4A2C1A"><circle className="eye" cx="17" cy="26" r="3" /><circle className="eye" cx="31" cy="26" r="3" /><path d="M20 31q4 5 8 0z" /></g></svg>
            </div>
            <div className="mo-say"><span key={os + i}>{i ? status : `“${d.cmd}”`}</span></div>
          </div>
          <ol className="mo-loop">{loop.map((x, k) => <li key={x} className={k === stage ? "on" : ""}>{x}</li>)}</ol>
          <button className="btn sm" onClick={() => setPlay(!play)}>{play ? "Pause demo" : "Play demo"}</button>
          {!play && <button className="btn sm" style={{ marginLeft: 10 }} onClick={() => setI((i + 1) % d.scenes.length)}>Next step</button>}
          <p className="small">Animated illustration of how a task runs.</p>
        </div>
      </div>
    </section>
  );
}
