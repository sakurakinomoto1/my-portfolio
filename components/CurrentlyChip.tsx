"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const current_items = [
  {
    label: "currently playing:",
    title: "Dressmaker",
    color: "bg-accent-quinary",
    icon: "/chip-icons/handheld.svg",
  },
  {
    label: "currently watching:",
    title: "Yona of the Dawn",
    color: "bg-[#f28b8b]",
    icon: "/chip-icons/tv.svg",
  },
  {
    label: "currently reading:",
    title: "Though I Am An Inept Villainess",
    color: "bg-accent-tertiary",
    icon: "/chip-icons/book.svg",
  },
  {
    label: "on repeat:",
    title: "EPIC The Musical",
    color: "bg-[#c9d8ee]",
    icon: "/chip-icons/headphones.svg",
  },
  {
    label: "favorite food:",
    title: "Pasta",
    color: "bg-[#ffd2a8]",
    icon: "/chip-icons/pasta.svg",
  },
  {
    label: "favorite drink:",
    title: "Oreo milkshakes",
    color: "bg-[#fff3a6]",
    icon: "/chip-icons/milkshake.svg",
  },
  {
    label: "favorite language:",
    title: "Python",
    color: "bg-[#b3e1f5]",
    icon: "/chip-icons/code.svg",
  },
];

export default function CurrentlyChip() {
  const [index, setIndex] = useState(0);
  const item = current_items[index];
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * current_items.length));
    setReady(true);
  }, []);

  useEffect(() => {
    current_items.forEach((item) => {
      const preload = new window.Image();
      preload.src = item.icon;
    });
  }, []);

  return (
    <button
      type="button"
      onClick={() => setIndex((index + 1) % current_items.length)}
      className={`mt-5 inline-flex items-center gap-2 cursor-pointer ${
        item.color
      } border-2 border-dark rounded-xl shadow-hard-sm px-3.5 py-1.5 ${
        ready ? "" : "invisible"
      }`}
    >
      <Image
        key={item.icon}
        src={item.icon}
        alt=""
        width={36}
        height={22}
        className="shrink-0"
      />
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[0.75rem] uppercase tracking-wider">
          {item.label}
        </span>
        <span className="font-mono font-bold text-[0.8rem]">{item.title}</span>
      </div>
    </button>
  );
}
