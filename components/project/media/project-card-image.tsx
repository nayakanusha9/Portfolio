import Image from "next/image";
import { cn } from "@/lib/utils";

type ProjectCardImageProps = {
  src: string;
  alt: string;
  interactive?: boolean;
  className?: string;
};

export function ProjectCardImage({
  src,
  alt,
  interactive = true,
  className,
}: ProjectCardImageProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 100vw, 50vw"
      className={cn(
        "object-cover object-center",
        interactive &&
          "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]",
        className
      )}
    />
  );
}
