import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  imageSrc: string;
};

export default function ProfileHeader({ name, bio, imageSrc }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={imageSrc}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        preload
        className="h-32 w-32 rounded-full border-2 border-zinc-900 object-cover sm:h-40 sm:w-40 dark:border-zinc-100"
      />
      <h1 className="mt-6 text-2xl font-semibold text-zinc-900 dark:text-zinc-50">{name}</h1>
      <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
