import { Image, Film, Music2 } from "lucide-react";

export function Placeholder({
  kind = "image",
  label,
  className = "",
}: {
  kind?: "image" | "video" | "audio";
  label: string;
  className?: string;
}) {
  const Icon = kind === "video" ? Film : kind === "audio" ? Music2 : Image;
  return (
    <div
      className={"media-placeholder " + kind + " " + className}
      role="img"
      aria-label={label}
    >
      <div className="strings" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="placeholder-core">
        <Icon size={28} strokeWidth={1.2} />
        <span>{label}</span>
      </div>
    </div>
  );
}
