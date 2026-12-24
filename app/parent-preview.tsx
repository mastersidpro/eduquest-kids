"use client";

import { ChartNoAxesColumn, Heart, Medal, Settings, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const views = [
  {
    image: "parent",
    icon: ChartNoAxesColumn,
    en: {
      label: "Progress",
      description: "See which lessons and quizzes your child has finished. Tap a subject in the app to pick the next activity together.",
    },
    fil: {
      label: "Pag-unlad",
      description: "Tingnan ang mga aralin at pagsusulit na natapos ng anak mo. Pumindot ng paksa sa app para magkasama kayong pumili ng susunod na gawain.",
    },
  },
  {
    image: "badges",
    icon: Medal,
    en: {
      label: "Badges",
      description: "Browse the badges your child has earned across seven subjects. Ask which one they’re proudest of and what they learned.",
    },
    fil: {
      label: "Medalya",
      description: "Tingnan ang mga medalyang nakuha ng anak mo sa pitong paksa. Tanungin kung alin ang pinakagusto niya at kung ano ang natutuhan niya.",
    },
  },
  {
    image: "settings",
    icon: Settings,
    en: {
      label: "Settings",
      description: "Choose Ollie or Kuromi together. You can set the language for pronunciation and quizzes separately from the app’s language.",
    },
    fil: {
      label: "Mga setting",
      description: "Pumili ng maskot kasama ang anak mo. Puwedeng magkaiba ang wika ng app at ang wikang maririnig sa pagbigkas at mga pagsusulit.",
    },
  },
] as const;

export default function ParentPreview({ filipino }: { filipino: boolean }) {
  const [selected, setSelected] = useState(0);
  const language = filipino ? "fil" : "en";
  const view = views[selected];
  const title = filipino ? "Para sa magulang" : "For parents";

  return (
    <section id="parents" className="tint block" aria-labelledby="parent-title">
      <div className="wrap parent-layout">
        <div>
          <span className="age">
            <Heart size={18} fill="#ff8598" aria-hidden="true" />
            {title}
          </span>
          <h2 id="parent-title">
            {filipino ? "Subaybayan ang pag-unlad ng anak mo" : "Follow your child’s progress"}
          </h2>
          <div
            className="parent-switch"
            role="group"
            aria-label={filipino ? "Pumili ng pahinang sisilipin" : "Preview parent screens"}
          >
            {views.map(({ image, icon: Icon, ...copy }, index) => (
              <button
                key={image}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <Icon aria-hidden="true" />
                {copy[language].label}
              </button>
            ))}
          </div>
          <p className="parent-description" aria-live="polite">
            {views.map((item, index) => (
              <span key={item.image} aria-hidden={selected !== index}>
                {item[language].description}
              </span>
            ))}
          </p>
        </div>
        <div className="parent-phone">
          <Star className="spark" aria-hidden="true" />
          <Star className="spark" aria-hidden="true" />
          <Image
            className="phone"
            src={`/screenshots/${filipino ? "fil/" : ""}${view.image}.png`}
            width={390}
            height={844}
            sizes="260px"
            alt={`${title} · ${view[language].label}`}
          />
        </div>
      </div>
    </section>
  );
}
