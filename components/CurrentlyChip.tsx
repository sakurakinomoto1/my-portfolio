"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const current_items = [
  { label: "currently playing:", title: "Dressmaker" },
  { label: "currently watching:", title: "Yona of the Dawn" },
  { label: "currently reading:", title: "Though I Am An Inept Villainess" },
  { label: "on repeat:", title: "EPIC The Musical" },
  { label: "favorite food:", title: "Pasta" },
  { label: "favorite drink:", title: "Oreo milkshakes" },
  { label: "favorite language:", title: "Python" },
];

export default function CurrentlyChip() {
  const [index, setIndex] = useState(0);
  const item = current_items[index];
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * current_items.length));
    setReady(true);
  }, []);

  return (
    <button
      type="button"
      onClick={() => setIndex((index + 1) % current_items.length)}
      className={`mt-5 inline-flex items-center gap-2 cursor-pointer bg-accent-quinary border-2 border-dark rounded-xl shadow-hard-sm px-3.5 py-1.5 ${ready ? "" : "invisible"}`}
    >
      <Image
        src="/handheld.svg"
        alt=""
        width={34}
        height={20}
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
