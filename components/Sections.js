import { site, wa, heroLines, heroStats, sapna, templates, services, process, projects, easy, experience, certs, khusnoor, clientWork } from "@/data/content";
import { Mail, Phone, Pin, GearInfinity, LinkedIn, GitHub, WhatsApp, Instagram, Google, WebsiteIcon } from "@/components/Icons";
import ProjectList from "@/components/ProjectList";
import Rotator from "@/components/Rotator";
import TradeIcon from "@/components/TradeIcons";
import Link from "next/link";
import { AutomationIcon, CrmIcon, ChatbotIcon, DashboardIcon, SearchIcon, CloudIcon, AdsIcon } from "@/components/ServiceIcons";
import { courses, hours } from "@/data/courses";
import Faq from "@/components/Faq";
import { trades } from "@/data/trades";
import { homeFaq } from "@/data/content";

// Khali ya "#" link ko hide karne ke liye
const ok = (u) => u && u !== "#";
const Row = ({ a, b, red }) => (<div className="brow"><span>{a}</span><i /><b className={red ? "red" : ""}>{b}</b></div>);

export function Hero() {
  return (
    <section id="top" className="sec wall ink hero">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eb-full">Clinic · Gym · Café · Real Estate · Services</span><Rotator items={["Clinic", "Gym", "Café", "Real Estate", "Jewellery", "Services"]} /></div>
          <h1 className="hero-title">{heroLines.map((l, i) => {
            if (i !== heroLines.length - 1) return <span key={l} className="t1">{l}</span>;
            const [first, ...rest] = l.split(" ");
            return <span key={l} className="t2">{first} <em>{rest.join(" ")}</em></span>;
          })}</h1>
          <p className="hero-sub">I build the website behind the sign.</p>
          <p className="lead">Full-stack web developer in Sonipat, Haryana. Live client sites.</p>
          <div className="row-btns">
            <a className="btn" href={wa()} target="_blank" rel="noreferrer">Get a website for your business →</a>
            <a className="btn alt" href={site.resume} target="_blank" rel="noreferrer">Hiring? See my resume</a>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-art"><span className="disc" /><span className="orbit-wrap" aria-hidden="true"><span className="arc"><i className="star" /></span></span><img src="/statue.webp" alt="" width="1000" height="960" fetchPriority="high" decoding="async" /></div>
          <div className="stats">
            <div className="stat"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg><div><b>{projects.length}+</b><span>Projects</span></div></div>
            {heroStats.clients && <div className="stat"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></svg><div><b>{heroStats.clients}</b><span>Happy Clients</span></div></div>}
            <div className="stat"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.7V17c0 .6-.5 1-1.2 1.2C7.8 18.5 7 20 7 22M14 14.7V17c0 .6.5 1 1.2 1.2 1 .3 1.8 1.8 1.8 3.8M18 2H6v7a6 6 0 0 0 12 0Z" /></svg><div><b>{certs.length}+</b><span>Certificates</span></div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy({ id, d }) {
  return (
    <section id={id} className="sec wall chalk">
      <h2 className="d one-line">{d.title[0]}<br className="dbr" /> {d.title[1]}</h2>
      <div className={`split ${d.image ? "" : "one"}`}>
        <div className="bill">
          <div className="stamp">Live</div>
          <div className="bill-h">{d.billNo}</div>
          <p className="bill-d">{d.text}</p>
          {d.rows.filter(([, v]) => v).map(([k, v]) => <Row key={k} a={k} b={v} red={k === "Result"} />)}
          {ok(d.url) && <a className="btn" href={d.url} target="_blank" rel="noreferrer">Open live site ↗</a>}
        </div>
        {d.image && (
          <div className="shots-wrap">
            <div className="browser"><div className="browser-bar"><i /><i /><i /></div><img src={d.image} alt={d.alt} loading="lazy" decoding="async" style={{ display: "block", width: "100%" }} /></div>
            {d.mobile && <div className="sphone"><img src={d.mobile} alt={`${d.alt} (mobile view)`} loading="lazy" decoding="async" /></div>}
          </div>
        )}
      </div>
    </section>
  );
}

export const Sapna = () => <CaseStudy id="work" d={sapna} />;
export const KhusNoor = () => <CaseStudy id="khusnoor" d={khusnoor} />;

export function Templates() {
  return (
    <section id="demo" className="sec wall ink">
      <h2 className="d">Templates by trade</h2>
      <p className="lead">Pick your business. Each one is a ready site I customise for you.</p>
      <div className="rates">
        {templates.map((t) => (
          <div key={t.name} className="rate">
            <div className="rate-top">
              <span className="rate-n">{t.name}</span>
              <span className="sw" style={{ background: t.c[0] }} /><span className="sw" style={{ background: t.c[1] }} />
              <TradeIcon name={t.name} />
              <i />
              {t.demo
                ? <a className="tagy" href={t.demo} target="_blank" rel="noreferrer">Live demo ↗</a>
                : <a className="tagy" href={wa(`Hi, I'd like the ${t.name} template`)} target="_blank" rel="noreferrer">Ask for demo</a>}
            </div>
            <div className="rate-d">{t.text} {trades.find((x) => x.match === t.name) && <><Link className="ul2" href={`/${trades.find((x) => x.match === t.name).slug}`}>Details →</Link> · </>}<a className="ul2" href={wa(`Hi Shiva, I run a ${t.name.toLowerCase()} business. I'd like this website.`)} target="_blank" rel="noreferrer">Get this ↗</a></div>
          </div>
        ))}
      </div>
      <p className="small">Don't see your trade? <a className="ul" href={wa("Hi, my trade is ")} target="_blank" rel="noreferrer">Ask on WhatsApp</a> · <a className="ul" href={site.moreDemos} target="_blank" rel="noreferrer">More demos ↗</a></p>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="sec wall chalk">
      <h2 className="d">What I do</h2>
      <div className="svc">
        {services.map(([a, b]) => { const Ic = { "Website Development": WebsiteIcon, "AI Automation Setup": AutomationIcon, "Custom CRM": CrmIcon, "AI Chatbot": ChatbotIcon, "Web App & Admin Panel": DashboardIcon, "Google Business Setup": Google, "WhatsApp Business Setup": WhatsApp, "Insta Business Boost": Instagram, "Meta Ads Management": AdsIcon, "Local SEO": SearchIcon, "Hosting, Domain & Deployment": CloudIcon }[a]; return (<div key={a} className="svc-row"><div className="svc-n">{Ic && <span className="svc-ico"><Ic size={34} /></span>}<span>{a}</span></div><div className="svc-d">{b}</div></div>); })}
      </div>
      <div className="stickers">
        <span className="small b">Demo sites for</span>
        {templates.map((t) => <span key={t.name} className="sticker">{t.name}</span>)}
        <a className="btn" href={wa("Hi, I want a free demo")} target="_blank" rel="noreferrer">Get a free demo</a>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="sec wall yel">
      <div className="between"><h2 className="d">How a project goes</h2><a className="btn dk" href={wa("Hi, I want a free demo")} target="_blank" rel="noreferrer">Start with a free demo</a></div>
      <div className="tickets">
        {process.map(([a, b], i) => (
          <div key={a} className="ticket"><div className="d tk-n">{i + 1}</div><div className="tk-t">{a}</div><p>{b}</p></div>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="sec wall chalk">
      <div className="between"><h2 className="d">Projects</h2><span className="small">Things I built for myself.</span></div>
      <ProjectList />
    </section>
  );
}

const flow = ["Your message", "Rule-based parser", "AI (complex asks, your own key)", "GitHub · Vercel · Netlify · Render"];

export function EasyDevOps() {
  return (
    <section id="easydevops" className="sec wall ink">
      <div className="split narrow">
        <div>
          <span className="mk">Engineering project</span>
          <h2 className="d one-line ed-h" style={{ marginTop: 18 }}><GearInfinity className="ed-ico" size={40} /><span>Easy<br className="dbr" />DevOps</span></h2>
          <p className="lead">Deploy from chat, no CLI. Create GitHub repos, deploy to Vercel, Netlify and Render, manage env vars and pull requests, in English or Hinglish. Works on phone and laptop.</p>
          <div className="stickers">{["Next.js", "GitHub OAuth", "Rules-first parser", "AI Gateway", "Platform APIs"].map((x) => <span key={x} className="sticker">{x}</span>)}</div>
          <a className="btn" href={site.easyUrl} target="_blank" rel="noreferrer">Open live app ↗</a>
          <p className="small edl">Read more: {[["Features", "/features"], ["How it works", "/how-it-works"], ["Commands", "/commands"], ["FAQ", "/faq"]].map(([l, p], k) => (<span key={l}>{k ? " · " : ""}<a className="ul2" href={`${site.easyUrl}${p}`} target="_blank" rel="noreferrer">{l}</a></span>))}</p>
        </div>
        <div className="notes">
          <div className="flow" aria-label="How a command flows">{flow.map((x) => <span key={x} className="fl">{x}</span>)}</div>
          {easy.map(([a, b]) => (<div key={a} className="note"><span className="mk">{a}</span><p>{b}</p></div>))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="sec wall chalk">
      <div className="split about">
        <div className="vcard">
          {site.photo
            ? <img className="vc-photo" src={site.photo} alt={`${site.name}, full-stack web developer from Kharkhoda, Haryana`} loading="lazy" decoding="async" />
            : <div className="vc-logo"><img src="/shiva-logo.png" alt="" /></div>}
          <div className="vc-top"><div><div className="vc-n">{site.name}</div><div className="vc-r">Full-stack developer</div></div></div>
          <div className="vc-c">{site.location}</div>
        </div>
        <div>
          <h2 className="d">About</h2>
          <p className="big2">Self-driven full-stack developer from Kharkhoda, Haryana. I build websites and AI tools for businesses, and I started by deploying from a phone.</p>
          <div className="exp">
            {experience.map(([a, b, c]) => (<div key={a} className="exp-row"><div><b>{a}</b><span>{b}</span></div><em>{c}</em></div>))}
          </div>
          <div className="row-btns" id="resume"><a className="btn" href={site.resume} target="_blank" rel="noreferrer">Resume ↓</a>{ok(site.github) && <a className="btn alt" href={site.github} target="_blank" rel="noreferrer">GitHub ↗</a>}</div>
        </div>
      </div>
    </section>
  );
}

export function Certificates() {
  return (
    <section id="certs" className="sec wall sand">
      <div className="between"><h2 className="d">Certificates</h2><span className="small">{certs.some((c) => c.image) ? "Tap any one to open it full size." : ""}</span></div>
      <div className="certs">
        {certs.map((c, i) => {
          const inner = (<>{c.image && <img src={c.image} alt={`${c.title} certificate, ${c.by}`} loading="lazy" decoding="async" />}<b>{c.title}</b><span>{c.by}</span></>);
          return c.image
            ? <a key={i} href={c.image} target="_blank" rel="noreferrer" className="frame">{inner}</a>
            : <div key={i} className="frame plain">{inner}</div>;
        })}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="sec wall yel contact">
      <div><div className="open-sign"><span className="d">Open</span><small>for freelance work and internships</small></div><h2 className="d huge">Let's talk.</h2></div>
      <div className="contact-grid">
        <div>
          <a className="btn dk big" href={wa()} target="_blank" rel="noreferrer"><WhatsApp size={22} />WhatsApp me</a>
          <div className="row-btns pair">
            <a className="btn wh" href={`mailto:${site.email}`}><Mail size={20} />Email</a>
            <a className="btn wh" href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone size={20} />Call</a>
          </div>
          <div className="row-btns mini">
            {ok(site.linkedin) && <a className="btn alt" href={site.linkedin} target="_blank" rel="noreferrer"><LinkedIn size={20} />LinkedIn</a>}
            {ok(site.github) && <a className="btn alt" href={site.github} target="_blank" rel="noreferrer"><GitHub size={20} />GitHub</a>}
          </div>
        </div>
        <div className="mapbox">
          <iframe title={`Map: ${site.location}`} src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          <a className="map-cap" href={site.mapLink} target="_blank" rel="noreferrer"><span><Pin size={18} /> {site.location}</span><span>Open in Maps ↗</span></a>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq" className="sec wall chalk">
      <h2 className="d">Questions</h2>
      <Faq items={homeFaq} />
    </section>
  );
}

export function CoursesTeaser() {
  const shown = courses.filter((c) => c.featured);
  return (
    <section id="courses" className="sec wall ink">
      <span className="mk">Free</span>
      <h2 className="d" style={{ marginTop: 18 }}>Learn with me</h2>
      <p className="lead">{courses.length} free courses, chapter by chapter, in simple English. Copy the code, see the output, take the quiz and track your score. No sign-up.</p>
      <div className="cgrid">
        {shown.map((c) => (
          <Link key={c.slug} href={`/courses/${c.slug}`} className="ccard">
            <span className="mk">{c.level}</span>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
            <span className="cmeta">{c.chapters.length} chapters · about {hours(c)} hours · Free</span>
          </Link>
        ))}
      </div>
      <div className="stickers"><Link className="btn" href="/courses">See all {courses.length} courses →</Link></div>
    </section>
  );
}

const cwIcons = { google: Google, ads: AdsIcon, instagram: Instagram, whatsapp: WhatsApp, website: WebsiteIcon };

export function ClientWork() {
  const c = clientWork;
  return (
    <section id="client-work" className="sec wall ink">
      <span className="cw-badge"><i />{c.badge}</span>
      <h2 className="d">{c.title}</h2>
      <p className="lead">{c.text}</p>
      <div className="cw-grid">
        {c.cards.map((x) => (
          <article key={x.title} className="cw-card">
            <div className="cw-top">
              <b className="cw-num">{x.number}</b>
              <div className="cw-icons" aria-hidden="true">{x.icons.map((n) => { const Ic = cwIcons[n]; return Ic ? <span key={n}><Ic size={22} /></span> : null; })}</div>
            </div>
            <h3>{x.title}</h3>
            <p>{x.text}</p>
            <ul>{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
      {c.clients.length > 0 && (
        <div className="cw-clients">
          {c.clients.map((x) => {
            const inner = <><b>{x.name}</b><span>{x.work}</span></>;
            return ok(x.link) ? <a key={x.name} href={x.link} target="_blank" rel="noreferrer">{inner}</a> : <div key={x.name}>{inner}</div>;
          })}
        </div>
      )}
      <div><a className="btn" href={wa(c.message)} target="_blank" rel="noreferrer">{c.button} →</a></div>
    </section>
  );
}
