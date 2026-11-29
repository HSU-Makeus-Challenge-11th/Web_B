import Image from "next/image";
import { cn } from "../../utils/cn";

interface MovieImageProps {
  src: string | null;
  alt: string;
  className?: string;
  /** 원본 비율을 알려 주는 값이에요. 실제 표시 크기는 className으로 정해요. (기본: 포스터 2:3) */
  width?: number;
  height?: number;
  /** 화면에서 차지할 너비. 브라우저가 알맞은 크기의 이미지를 고르는 데 써요. */
  sizes?: string;
}

/** 이미지 URL이 없으면 같은 크기의 회색 영역에 안내 문구를 보여 줘요. */
export function MovieImage({ src, alt, className, width = 500, height = 750, sizes = "300px" }: MovieImageProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt || "이미지 없음"}
        className={cn("flex items-center justify-center bg-line text-sm text-fg-secondary", className)}
      >
        이미지 없음
      </div>
    );
  }

  // img → next/image: 화면에 필요한 크기와 형식(webp 등)으로 줄여서 받아요 (next.config.ts에 image.tmdb.org 허용)
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={cn("object-cover", className)}
    />
  );
}
