import type { CSSProperties, ReactNode } from "react";
import { PREMIUM_PLANS, botCtaUrl, som } from "@/lib/site";
import { fill, type HomeCopy } from "@/lib/home-copy";
import type { Lang } from "@/lib/translations";
import { StarIcon } from "../icons";
import {
  At,
  Bubble,
  ChatHead,
  Compose,
  Dawn,
  Glyph,
  MuteBar,
  StatusBar,
} from "./parts";

/** Ovozli xabar to‘lqini, balandliklar % da */
const WAVE = [
  22, 40, 62, 48, 86, 100, 70, 44, 60, 92, 76, 38, 26, 54, 84, 66, 42, 30, 58,
  88, 72, 50, 34, 64, 96, 58, 36, 24, 46, 30,
];

type P = { c: HomeCopy };

/** Telegram’ning «Premium» oynasi: muddatlar jonli, sahifadagi tanlov bilan bir xil */
export function IntroScreen({
  c,
  lang,
  selected,
  onSelect,
}: P & { lang: Lang; selected: number; onSelect: (i: number) => void }) {
  const plan = PREMIUM_PLANS[selected];
  return (
    <div className="s-intro">
      <StatusBar />
      <span className="in-x">
        <svg viewBox="0 0 16 16">
          <path d="m2 2 12 12M14 2 2 14" />
        </svg>
      </span>
      <img src="/brand/star.webp" alt="" width={300} height={300} />
      <b className="in-t">Telegram Premium</b>
      <p className="in-p">{c.phone.intro.text}</p>
      <div className="in-card">
        {PREMIUM_PLANS.map((p, i) => (
          <div
            key={p.id}
            className={`in-row${i === selected ? " is-on" : ""}`}
            onClick={() => onSelect(i)}
          >
            <i>
              <svg viewBox="0 0 24 24">
                <path d="m6.5 12.5 3.8 3.8 7.4-8" />
              </svg>
            </i>
            <span>
              {c.plans.months[i]}
              {p.saving > 0 && <em>−{p.saving}%</em>}
              <small>
                {fill(c.plans.perMonth, { x: som(p.perMonth, lang) })}
              </small>
            </span>
            <b>{som(p.price, lang)}</b>
          </div>
        ))}
      </div>
      <div className="in-card in-list">
        {c.scenes.slice(0, 6).map((s, i) => (
          <div key={s.name} className="in-feat">
            <Glyph scene={i + 1} />
            <span>
              {s.name}
              <small>
                {c.free}: {s.free}
              </small>
            </span>
          </div>
        ))}
      </div>
      <div className="in-foot">
        <a
          href={botCtaUrl("hero")}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
        >
          {fill(c.phone.intro.buy, { x: som(plan.price, lang) })}
        </a>
      </div>
    </div>
  );
}

function Voice({ length, time }: { length: string; time: string }) {
  const wave = length === "0:04" ? WAVE.slice(9, 27) : WAVE;
  return (
    <>
      <div className="vm-top">
        <span className="vm-play">
          <svg viewBox="0 0 24 24">
            <path d="M8 5.3v13.4a1 1 0 0 0 1.5.86l11-6.7a1 1 0 0 0 0-1.72l-11-6.7A1 1 0 0 0 8 5.3Z" />
          </svg>
        </span>
        <span className="vm-wave">
          {wave.map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </span>
        <span className="vm-a">
          <svg viewBox="0 0 28 20">
            <path d="M3 10h8M8 6.5l3.5 3.5L8 13.5M15 16l4.6-12L24.2 16M16.5 12.2h6.2" />
          </svg>
        </span>
      </div>
      <div className="vm-len">
        {length}
        <At time={time} />
      </div>
    </>
  );
}

function VoiceScreen({ c }: P) {
  const t = c.phone.voice;
  return (
    <>
      <ChatHead
        title={t.who}
        state={t.state}
        tone="linear-gradient(#ffb072,#f2643f)"
      />
      <div className="msgs">
        <Bubble className="early">
          {t.before[0]}
          <At time="13:20" />
        </Bubble>
        <Bubble out className="early">
          {t.before[1]}
          <At time="13:21" sent />
        </Bubble>
        <Bubble className="call early">
          <svg viewBox="0 0 24 24">
            <path d="M6.2 3.5 9 4l1.2 4-2 1.8a11 11 0 0 0 6 6l1.8-2 4 1.2.5 2.8a2 2 0 0 1-2 2.7A15.5 15.5 0 0 1 3.5 5.5a2 2 0 0 1 2.7-2Z" />
          </svg>
          {t.missed}
          <At time="14:01" />
        </Bubble>
        <Bubble out>
          {t.out}
          <At time="14:02" sent />
        </Bubble>
        <Bubble className="vm">
          <Voice length="0:09" time="14:03" />
          <div className="vm-text">
            <p>
              {t.text.split(" ").map((word, i) => (
                <span key={i} style={{ "--i": i } as CSSProperties}>
                  {word}{" "}
                </span>
              ))}
            </p>
          </div>
        </Bubble>
        <Bubble out className="late">
          {t.reply}
          <At time="14:04" sent />
        </Bubble>
        <Bubble>
          {t.thanks}
          <At time="14:05" />
        </Bubble>
        <Bubble className="vm">
          <Voice length="0:04" time="14:06" />
        </Bubble>
      </div>
      <Compose text={c.phone.message} />
    </>
  );
}

function AdsScreen({ c }: P) {
  const t = c.phone.ads;
  return (
    <>
      <ChatHead
        title={t.who}
        state={t.state}
        tone="linear-gradient(#f58ea8,#c9386b)"
      />
      <div className="msgs">
        <Bubble className="post">
          <span className="post-img">
            <Dawn />
          </span>
          <p>{t.post}</p>
          <div className="post-re">
            <span>👍 1,2K</span>
            <span>❤️ 873</span>
            <span>🔥 312</span>
          </div>
          <At time="08:05" />
        </Bubble>
        <span className="gone">
          <Glyph scene={2} />
          {t.gone}
        </span>
        <div className="ad">
          <div>
            <Bubble className="ad-b">
              <small>{t.label}</small>
              <b>{t.title}</b>
              <p>{t.text}</p>
              <span>{t.button}</span>
            </Bubble>
          </div>
        </div>
        <Bubble className="post">
          <span className="post-img is-dusk">
            <Dawn />
          </span>
          <p>{t.next}</p>
        </Bubble>
      </div>
      <MuteBar text={c.phone.mute} />
    </>
  );
}

function FileScreen({ c }: P) {
  const t = c.phone.file;
  return (
    <>
      <ChatHead
        title={t.who}
        state={t.state}
        tone="linear-gradient(#e08be0,#a94bd4)"
      />
      <div className="msgs">
        <span className="day early">{c.phone.today}</span>
        <Bubble className="early">
          <b className="from">{t.before[0]}</b>
          {t.before[1]}
          <At time="21:15" />
        </Bubble>
        <Bubble>
          <b className="from">{t.ask[0]}</b>
          {t.ask[1]}
          <At time="21:32" />
        </Bubble>
        <Bubble out className="doc">
          <div className="doc-top">
            <span className="doc-ring">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="21" />
                <circle
                  className="go"
                  cx="24"
                  cy="24"
                  r="21"
                  pathLength="100"
                />
              </svg>
              <svg className="up" viewBox="0 0 24 24">
                <path d="M12 19V6M6.5 11.5 12 6l5.5 5.5" />
              </svg>
              <svg className="ok" viewBox="0 0 24 24">
                <path d="m6 12.5 4.2 4.2L18.5 8" />
              </svg>
            </span>
            <span>
              <b>{t.name}</b>
              <small>{t.size}</small>
            </span>
          </div>
          <p>{t.out}</p>
          <At time="21:40" sent />
        </Bubble>
        <div className="cap">
          <b>{t.cap}</b>
          <div className="cap-bar">
            <span>{t.free}</span>
            <span>{t.premium}</span>
            <i>{t.size}</i>
          </div>
        </div>
        <Bubble className="late">
          <b className="from">{t.thanks[0]}</b>
          {t.thanks[1]}
          <At time="21:47" />
        </Bubble>
      </div>
      <Compose text={c.phone.message} />
    </>
  );
}

function TranslateScreen({ c, lang }: P & { lang: Lang }) {
  const t = c.phone.translate;
  const from = lang === "en" ? "uz" : "en";
  return (
    <>
      <ChatHead
        title={t.who}
        state={t.state}
        tone="linear-gradient(#b99bff,#7762ff)"
      />
      <div className="msgs">
        <div className="tr-bar">
          <Glyph scene={4} />
          <span className="flip">
            <b>{t.offer}</b>
            <b>{t.done}</b>
          </span>
        </div>
        {t.posts.map(([original, translated], i) => (
          <Bubble key={original} className="tr">
            <p className="flip" style={{ "--i": i } as CSSProperties}>
              <span lang={from}>{original}</span>
              <span>{translated}</span>
            </p>
            <At time={["10:12", "10:40", "11:05"][i]} />
          </Bubble>
        ))}
        <Bubble className="post">
          <span className="post-img is-art" />
        </Bubble>
      </div>
      <MuteBar text={c.phone.mute} />
    </>
  );
}

const COVER: [x: number, y: number, size: number, turn: number][] = [
  [8, 22, 26, -14],
  [23, 58, 20, 12],
  [30, 16, 18, 24],
  [70, 15, 20, -20],
  [79, 56, 24, 16],
  [92, 24, 24, -6],
  [10, 82, 18, 10],
  [90, 84, 18, -12],
  [50, 6, 16, 4],
];

/** Profil: avval oddiy kulrang, keyin rang, belgi va status yonadi */
export function ProfileScreen({ c }: P) {
  const t = c.phone.profile;
  return (
    <div className="s-prof">
      <div className="pf-cover">
        {COVER.map(([x, y, width, turn]) => (
          <StarIcon
            key={`${x}-${y}`}
            style={{ left: `${x}%`, top: `${y}%`, width, rotate: `${turn}deg` }}
          />
        ))}
      </div>
      <StatusBar light />
      <span className="pf-ava">
        <span>{t.name[0]}</span>
      </span>
      <b className="pf-name">
        {t.name}
        <img src="/brand/star-224.webp" alt="" width={34} height={34} />
      </b>
      <span className="pf-state">{t.state}</span>
      <div className="pf-act">
        {[
          "M4.5 5.5h15a1.5 1.5 0 0 1 1.5 1.5v8a1.5 1.5 0 0 1-1.5 1.5H11L6.5 20v-3.5h-2A1.5 1.5 0 0 1 3 15V7a1.5 1.5 0 0 1 1.5-1.5Z",
          "M6.2 3.5 9 4l1.2 4-2 1.8a11 11 0 0 0 6 6l1.8-2 4 1.2.5 2.8a2 2 0 0 1-2 2.7A15.5 15.5 0 0 1 3.5 5.5a2 2 0 0 1 2.7-2Z",
          "M4 6.5h9.5A1.5 1.5 0 0 1 15 8v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 16V8A1.5 1.5 0 0 1 4 6.5ZM15 11l6.5-3.5v9L15 13",
          "M4 12v8h16v-8M3 8h18v4H3Zm9 0v12M12 8S10.5 3.5 8 3.5 5.5 8 12 8Zm0 0s1.5-4.5 4-4.5S18.5 8 12 8Z",
        ].map((d, i) => (
          <span key={d}>
            <svg viewBox="0 0 24 24">
              <path d={d} />
            </svg>
            {t.actions[i]}
          </span>
        ))}
      </div>
      <div className="pf-card">
        <span>
          <small>{t.userLabel}</small>
          <b>@dilnoza</b>
        </span>
        <span>
          <small>{t.bioLabel}</small>
          {t.bio}
        </span>
      </div>
      <div className="pf-tabs">
        {t.tabs.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <div className="pf-grid">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <i key={i} />
        ))}
      </div>
    </div>
  );
}

function ReactScreen({ c }: P) {
  const t = c.phone.react;
  return (
    <>
      <ChatHead
        title={t.who}
        state={t.state}
        tone="linear-gradient(#86c5ff,#3c84f0)"
      />
      <div className="msgs">
        <span className="day early">{c.phone.today}</span>
        <Bubble className="early">
          <b className="from">{t.ask[0]}</b>
          {t.ask[1]}
          <At time="16:18" />
        </Bubble>
        <div className="re-bar">
          {["❤️", "🔥", "🎉", "👍", "😍", "👏", "🤩"].map((e, i) => (
            <span key={e} style={{ "--i": i } as CSSProperties}>
              {e}
            </span>
          ))}
        </div>
        <Bubble className="re">
          <b className="from">{t.from}</b>
          <p>{t.text}</p>
          <div className="re-got">
            {["❤️", "🔥", "🎉"].map((e, i) => (
              <span key={e} style={{ "--i": i } as CSSProperties}>
                {e} <i>{c.phone.profile.name[0]}</i>
              </span>
            ))}
          </div>
          <At time="16:20" />
        </Bubble>
        <Bubble out className="late">
          {t.reply}
          <At time="16:21" sent />
        </Bubble>
        <span className="re-big">🎉</span>
        <Bubble>
          <b className="from">{t.from}</b>
          {t.party}
          <At time="16:24" />
        </Bubble>
      </div>
      <Compose text={c.phone.message} />
    </>
  );
}

function StealthScreen({ c }: P) {
  const t = c.phone.stealth;
  return (
    <>
      <Dawn />
      <StatusBar light />
      <div className="st-segs">
        <i />
        <i />
        <i />
      </div>
      <div className="st-who">
        <span>{t.who[0]}</span>
        <b>{t.who}</b>
        <small>{t.state}</small>
      </div>
      <div className="st-card">
        <Glyph scene={7} />
        <b>{t.title}</b>
        <p>{t.text}</p>
        {t.rows.map(([title, text], i) => (
          <div key={title}>
            <svg viewBox="0 0 24 24">
              <path
                d={
                  i
                    ? "M12 4a8 8 0 1 0 8 8M12 7.5V12l3 2M15.5 3l4 1-1 4"
                    : "M12 4a8 8 0 1 1-8 8M12 7.5V12l3 2M8.5 3l-4 1 1 4"
                }
              />
            </svg>
            <span>
              {title}
              <small>{text}</small>
            </span>
          </div>
        ))}
        <span className="st-btn flip">
          <b>{t.button}</b>
          <b>{t.done}</b>
        </span>
      </div>
    </>
  );
}

function LimitsScreen({ c }: P) {
  return (
    <>
      <StatusBar />
      <b className="lm-t">{c.phone.limits.title}</b>
      <div className="lm-list">
        {c.limits.rows.slice(0, 8).map(([label, free, premium], i) => (
          <div key={label} style={{ "--i": i } as CSSProperties}>
            <span>{label}</span>
            <div className="lm-bar">
              <b>{free}</b>
              <b>{premium}</b>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const TALK = [
  ["ovoz", VoiceScreen],
  ["reklama", AdsScreen],
  ["fayl", FileScreen],
  ["tarjima", TranslateScreen],
  ["profil", ProfileScreen],
  ["reaksiya", ReactScreen],
  ["yashirin", StealthScreen],
  ["chegara", LimitsScreen],
] as const;

/** Hamma ekran ustma-ust turadi, joriysi o‘rtada. iOS’dagi kabi yon tomondan surilib almashadi */
export default function Screens({
  c,
  lang,
  scene,
  intro,
}: P & { lang: Lang; scene: number; intro: ReactNode }) {
  const pos = (i: number) => (i < scene ? "prev" : i > scene ? "next" : "now");
  return (
    <>
      <div className="s" data-pos={pos(0)}>
        {intro}
      </div>
      {TALK.map(([id, Screen], i) => (
        <div key={id} className={`s s-${id}`} data-pos={pos(i + 1)}>
          {i < 4 || i === 5 ? <StatusBar /> : null}
          <Screen c={c} lang={lang} />
        </div>
      ))}
    </>
  );
}
