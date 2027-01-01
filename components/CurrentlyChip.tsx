import Image from "next/image";

export default function CurrentlyChip() {
  return (
    <div className="mt-5 inline-flex items-center gap-2 bg-accent-quinary border-2 border-dark rounded-xl shadow-hard-sm px-3.5 py-1.5">
      <Image
        src="/handheld.svg"
        alt=""
        width={34}
        height={20}
        className="shrink-0"
      />
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-[0.75rem] uppercase tracking-wider">
          currently playing:
        </span>
        <span className="font-mono font-bold text-[0.8rem]">
          Stardew Valley
        </span>
      </div>
    </div>
  );
}
