import { cn } from "@/lib/utils";

interface ElfiCharacterProps {
  variant: "1" | "2" | "3";
  size?: "small" | "medium" | "large";
  className?: string;
}

export default function ElfiCharacter({ variant, size = "medium", className }: ElfiCharacterProps) {
  const sizeMap = {
    small: { width: 60, height: 60 },
    medium: { width: 100, height: 100 },
    large: { width: 140, height: 140 },
  };

  const { width, height } = sizeMap[size];

  const imageSrc = variant === "1" 
    ? "/엘피_01_1753262664048.png"
    : variant === "2"
    ? "/엘피_03_1753262664047.png"
    : "/엘피 아이콘_1753262664044.png";

  return (
    <div className={cn("flex-shrink-0", className)}>
      <img
        src={imageSrc}
        alt="ELFI 캐릭터"
        width={width}
        height={height}
        className="object-contain"
      />
    </div>
  );
}