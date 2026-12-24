import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  AudioLines,
  Cloud,
  Languages,
  ListChecks,
  MousePointerClick,
  Star,
  Trophy,
  WifiOff,
} from "lucide-react";
import Navigation from "../navigation";
import Modules from "../modules";
import ParentPreview from "../parent-preview";

function Screen({
  name,
  label,
  filipino,
}: {
  name: string;
  label: string;
  filipino: boolean;
}) {
  return (
    <Image
      className="phone"
      src={`/screenshots/${filipino ? "fil/" : ""}${name}.png`}
      alt={label}
      width={390}
      height={844}
      sizes="(max-width: 820px) 42vw, 270px"
      loading={name === "home" ? "eager" : "lazy"}
    />
  );
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const filipino = (await params).locale === "fil";
  const t = (en: string, fil: string) => (filipino ? fil : en);
  const comingSoon = t("Coming soon on", "Paparating na sa");
  const launch = (
    <div className="stores">
      <span className="store">
        <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true">
          <path fill="#48cbff" d="M1 1v32l16-16Z" />
          <path fill="#5ddb90" d="M1 1q1-1 3 0l18 10-6 6Z" />
          <path fill="#ff5063" d="M1 33q1 1 3 0l18-10-6-6Z" />
          <path fill="#ffd044" d="M16 17l6-6 7 4q2 2 0 4l-7 4Z" />
        </svg>
        <span>
          <small>{comingSoon}</small>Google Play
        </span>
      </span>
      <span className="store">
        <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden="true">
          <path
            fill="currentColor"
            d="M21 1c.3 3.7-2.9 7.7-6.7 7.5C14 5 17.3 1.4 21 1ZM26 12c-5.7 3.4-4.7 11 1.2 13.1-1.5 3.7-4.1 8-7 8-2 0-3.1-1.4-5.7-1.4S10.6 33 8.8 33C5.3 33 1 25.3 1 18.6 1 12.7 4.8 9 9.3 9c2.1 0 4 1.5 5.4 1.5S18.4 9 20.6 9c2.2 0 4.1.9 5.4 3Z"
          />
        </svg>
        <span>
          <small>{comingSoon}</small>App Store
        </span>
      </span>
    </div>
  );
  const features = [
    { icon: WifiOff, text: t("Offline lessons", "Mga araling offline") },
    { icon: Languages, text: t("English + Filipino", "Ingles + Filipino") },
    {
      icon: MousePointerClick,
      text: t("Tap to count", "Pindutin para magbilang"),
    },
    { icon: ListChecks, text: t("Self-paced quizzes", "Walang takdang oras") },
    { icon: AudioLines, text: t("Listen and repeat", "Makinig at ulitin") },
    { icon: Trophy, text: t("41 badges", "41 medalya") },
  ];
  const questions = [
    [
      t("Who is the app for?", "Para kanino ang app?"),
      t(
        "EduQuest Kids is for children ages 3–5. Pictures and spoken words help children who are still learning to read.",
        "Para ito sa mga batang edad 3–5. May mga larawan at pagbigkas ng mga salita para sa mga nagsisimula pa lang magbasa.",
      ),
    ],
    [
      t("Can we switch languages?", "Puwede bang magpalit ng wika?"),
      t(
        "Yes. Switch between English and Filipino on Home. In Parent → Settings, you can choose a separate language for pronunciation and quiz audio.",
        "Oo. Pumili ng Filipino o English sa Simula. Sa Magulang → Mga setting, puwede ring pumili ng ibang wika para sa pagbigkas at mga tanong.",
      ),
    ],
    [
      t("Do we need internet access?", "Kailangan ba ng internet?"),
      t(
        "You’ll need a connection to download the app. Lessons work offline after installation.",
        "Kailangan ng internet para i-download ang app. Pagkatapos, puwede nang mag-aral offline.",
      ),
    ],
    [
      t("How do rewards work?", "Paano makakakuha ng gantimpala?"),
      t(
        "Each new lesson earns 20 XP and one star. Each new module quiz earns 10 XP. In Alphabet Adventure, finishing the letter quiz completes the lesson too. Children can replay without losing points or earning the same reward twice.",
        "Sa unang pagtatapos ng bawat aralin, may 20 XP at isang bituin. May 10 XP sa bawat bagong pagsusulit sa paksa. Sa Alpabeto, natatapos din ang aralin kapag nasagutan ang pagsusulit sa titik. Walang bawas o dagdag na puntos kapag inulit ito.",
      ),
    ],
    [
      t("Where can I check progress?", "Saan makikita ang progreso?"),
      t(
        "Open Parent → Progress to see lessons and quizzes by subject. Tap a subject to open it. Your child’s profile and progress are saved on this device.",
        "Sa Magulang → Pag-unlad, makikita ang mga natapos na aralin at pagsusulit sa bawat paksa. Pindutin ang paksa para buksan ito. Sa device na ito naka-save ang profile at pag-unlad ng bata.",
      ),
    ],
    [
      t("Can I download it now?", "Puwede na bang i-download?"),
      t(
        "EduQuest Kids is coming soon to Google Play for Android and the App Store for iOS.",
        "Paparating na ang EduQuest Kids sa Google Play para sa Android at sa App Store para sa iOS.",
      ),
    ],
  ];

  return (
    <>
      <Navigation filipino={filipino} />
      <main>
        <section id="home">
          <Cloud className="cloud left" />
          <Cloud className="cloud right" />
          <div className="wrap hero">
            <div>
              <span className="age">
                <Star size={19} fill="#ffbd22" color="#eb9300" />
                {t("For ages 3–5", "Para sa edad 3–5")}
              </span>
              <h1>
                {t("Learning Is an", "Ang Pag‑aaral ay Isang")}{" "}
                <em>{t("Adventure!", "Pakikipagsapalaran!")}</em>
              </h1>
              <p>
                {t(
                  "Explore seven subjects with Ollie or Kuromi. Learn in English and Filipino, even offline.",
                  "Tuklasin ang pitong paksa kasama si Ollie o Kuromi. Matuto sa Ingles at Filipino kahit walang internet.",
                )}
              </p>
              <div className="actions">
                {launch}
                <a className="pill" href="#learning">
                  {t("Explore lessons", "Mga aralin")} <ArrowDown size={20} />
                </a>
              </div>
            </div>
            <div className="art">
              <Star className="spark" />
              <Star className="spark" />
              <Star className="spark" />
              <Screen
                filipino={filipino}
                name="home"
                label={t(
                  "EduQuest Kids home screen",
                  "Simula ng EduQuest Kids",
                )}
              />
              <Image
                className="owl"
                src="/brand/ollie.png"
                alt="Ollie"
                width={414}
                height={378}
                loading="eager"
              />
            </div>
          </div>
          <svg
            className="wave"
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="white"
              d="M0 50Q70 -8 160 48Q240 16 310 62Q415 17 490 63Q580 35 660 69Q760 12 860 56Q935 19 1020 58Q1100 17 1200 54Q1290 -15 1370 43Q1410 22 1440 34V100H0Z"
            />
          </svg>
        </section>
        <section id="about" className="wrap intro">
          <h2>
            {t(
              "Little Learners. Big Adventures.",
              "Munting Mag-aaral. Malaking Pakikipagsapalaran.",
            )}
          </h2>
          <p>
            {t(
              "Count mangoes, listen to a lion or say thank you in Japanese. With 148 lessons, children can follow their curiosity and learn at their own pace.",
              "Magbilang ng mangga, pakinggan ang leon o magpasalamat sa wikang Nihonggo. Sa 148 aralin, puwedeng pumili ang bata ng gusto niyang matutuhan sa sarili niyang bilis.",
            )}
          </p>
        </section>
        <Modules filipino={filipino} />
        <section id="features" className="block tint">
          <div className="wrap">
            <h2>{t("How it works", "Paano maglaro")}</h2>
            <p>
              {t(
                "Pick a subject on Home. Tap a picture to explore, listen to a word, then finish the lesson or try a quiz. There’s no timer, and children can try again as often as they like.",
                "Pumili ng paksa sa Simula. Pindutin ang larawan at pakinggan ang salita. Tapusin ang aralin o sumagot sa pagsusulit. Walang takdang oras at puwedeng subukan ulit.",
              )}
            </p>
            <ul>
              {features.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <Icon />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="wrap block">
          <h2>{t("Inside EduQuest Kids", "Silipin ang EduQuest Kids")}</h2>
          <div className="gallery">
            {Object.entries({
              play: t("Pick a game", "Pumili ng laro"),
              counting: t("Count mangoes", "Magbilang ng mangga"),
              greeting: t("Say thank you", "Magpasalamat"),
              rewards: t("Explore rewards", "Tingnan ang mga gantimpala"),
            }).map(([name, label]) => (
              <figure key={name}>
                <Screen filipino={filipino} name={name} label={label} />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <ParentPreview filipino={filipino} />
        <section id="faq" className="wrap block">
          <h2>{t("Frequently asked questions", "Mga madalas itanong")}</h2>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
        <section className="block tint" id="download">
          <h2>
            {t(
              "Get ready for your first adventure!",
              "Maghanda sa unang pakikipagsapalaran!",
            )}
          </h2>
          {launch}
        </section>
      </main>
      <footer className="wrap bar">
        <a href="#home">© EduQuest Kids</a>
        <a className="back-to-top" href="#home">
          {t("Back to top", "Bumalik sa itaas")}
          <ArrowUp size={18} aria-hidden="true" />
        </a>
      </footer>
    </>
  );
}
