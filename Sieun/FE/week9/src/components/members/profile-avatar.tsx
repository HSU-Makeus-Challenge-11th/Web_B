import { Icon } from "../common/icon";
import { cn } from "../../utils/cn";

interface ProfileAvatarProps {
  imageUrl: string | null;
  className?: string;
}

export function ProfileAvatar({ imageUrl, className }: ProfileAvatarProps) {
  return (
    <div className={cn("flex size-20 items-center justify-center overflow-hidden rounded-full bg-line", className)}>
      {imageUrl ? (
        // 사용자가 고른 파일의 미리보기(blob: URL)라서 next/image로 최적화할 수 없어 img를 그대로 써요
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt="프로필 이미지" className="size-full object-cover" />
      ) : (
        <Icon name="person" className="size-8 text-fg" />
      )}
    </div>
  );
}
