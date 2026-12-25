import type { HomeCopy } from "@/lib/home-copy";
import type { Lang } from "@/lib/translations";
import Phone from "../film/Phone";
import { ProfileScreen } from "../film/Screens";
import { BuyScreen, PayScreen } from "../film/Store";

export default function How({
  c,
  lang,
  selected,
}: {
  c: HomeCopy;
  lang: Lang;
  selected: number;
}) {
  const screens = [
    <BuyScreen key="0" c={c} lang={lang} selected={selected} />,
    <PayScreen key="1" c={c} lang={lang} selected={selected} />,
    <div key="2" className="s" data-pos="now">
      <ProfileScreen c={c} />
    </div>,
  ];
  return (
    <section className="sec sec-off" id="qanday">
      <div className="wrap">
        <div className="sec-head">
          <h2>{c.how.title}</h2>
          <p>{c.how.lead}</p>
        </div>
        {/* Telefonda yonga suriladi: klaviatura bilan ham surish uchun fokus kerak */}
        <ol className="steps" tabIndex={0} aria-label={c.how.title}>
          {c.how.steps.map(([title, text], i) => (
            <li key={title}>
              <div className="step-phone">
                <Phone yaw={[14, 0, -14][i]}>{screens[i]}</Phone>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <p className="warn">{c.how.warning}</p>
      </div>
    </section>
  );
}
