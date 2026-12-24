"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { useRef, useState } from "react";

const activities = [
  {
    id: "alphabet",
    en: ["Alphabet Adventure", "Hear each letter from A to Z, then find the matching picture."],
    fil: ["Pakikipagsapalaran sa Alpabeto", "Pakinggan ang bawat titik mula A hanggang Z at hanapin ang katugmang larawan."],
  },
  {
    id: "numbers",
    en: ["Number World", "Count from 1 to 20 and hear each number in both languages."],
    fil: ["Mundo ng mga Numero", "Magbilang mula 1 hanggang 20 at pakinggan ang mga numero sa dalawang wika."],
  },
  {
    id: "quiz",
    en: ["Number quiz", "Which group has five? Match pictures, numbers and words in five quizzes."],
    fil: ["Pagsusulit sa mga numero", "Aling pangkat ang may lima? Itugma ang mga larawan, numero at salita sa limang pagsusulit."],
  },
  {
    id: "colors",
    en: ["Colors & Shapes", "Find 12 colors and 10 shapes in everyday objects."],
    fil: ["Mga Kulay at Hugis", "Hanapin ang 12 kulay at 10 hugis sa mga bagay sa paligid."],
  },
  {
    id: "animals",
    en: ["Animal Kingdom", "Meet 20 animals and match their sounds to their pictures."],
    fil: ["Kaharian ng mga Hayop", "Kilalanin ang 20 hayop at itugma ang mga tunog sa kanilang mga larawan."],
  },
  {
    id: "nature",
    en: ["Plants & Nature", "Follow a seed as it grows, explore the weather and learn to care for nature."],
    fil: ["Mga Halaman at Kalikasan", "Alamin kung paano tumutubo ang buto, kilalanin ang panahon at alagaan ang kalikasan."],
  },
  {
    id: "body",
    en: ["My Body & Healthy Habits", "Explore the five senses, handwashing and ways to stay safe with a trusted adult."],
    fil: ["Aking Katawan at Malulusog na Gawi", "Kilalanin ang limang pandama, wastong paghuhugas ng kamay at paghingi ng tulong sa nakatatanda."],
  },
  {
    id: "world",
    en: ["World & Language", "Spot the Philippine flag and learn greetings in five languages."],
    fil: ["Mundo at Wika", "Hanapin ang watawat ng Pilipinas at matutong bumati sa limang wika."],
  },
];

export default function Modules({ filipino }: { filipino: boolean }) {
  const language = filipino ? "fil" : "en";
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<(typeof activities)[number]>();

  return (
    <section id="learning" className="wrap block">
      <h2>{filipino ? "Pumili ng aralin o pagsusulit" : "Explore lessons and quizzes"}</h2>
      <p>{filipino ? "Pumili ng kard para masilip ang app." : "Select a card to see the screen your child will use."}</p>
      <div className="cards">
        {activities.map((item) => {
          const [title, description] = item[language];
          return (
            <article key={item.id}>
              <Image src={`/subjects/${item.id}.svg`} alt="" width={58} height={58} />
              <h3>
                <button type="button" aria-haspopup="dialog" onClick={() => {
                  setPreview(item);
                  dialog.current?.showModal();
                }}>
                  {title}
                  <ArrowUpRight size={24} aria-hidden="true" />
                </button>
              </h3>
              <p>{description}</p>
            </article>
          );
        })}
      </div>
      <dialog ref={dialog} aria-labelledby="preview-title" onClose={() => setPreview(undefined)}>
        <div className="preview-heading">
          <h3 id="preview-title">{preview?.[language][0]}</h3>
          <button type="button" aria-label={filipino ? "Isara" : "Close"} onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        {preview && (
          <Image key={preview.id} className="phone" width={390} height={844} loading="eager"
            src={`/screenshots/${filipino ? "fil/" : ""}${preview.id}.png`}
            alt={preview[language][1]} />
        )}
      </dialog>
    </section>
  );
}
