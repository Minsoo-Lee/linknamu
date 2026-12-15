type LinkCardProps = {
  title: string;
  url: string;
  emoji?: string;
  count: number;
  onClick: () => void;
};

export default function LinkCard({ title, url, emoji, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex w-full items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-16 py-4 text-[15px] font-medium text-stone-800 shadow-[0_6px_24px_-12px_rgba(120,64,30,0.35)] backdrop-blur-md transition duration-200 ease-out hover:bg-white/65 hover:shadow-[0_10px_28px_-12px_rgba(120,64,30,0.45)] motion-safe:hover:-translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-700"
    >
      {emoji && (
        <span aria-hidden="true" className="mr-2">
          {emoji}
        </span>
      )}
      {title}
      <span className="absolute right-5 text-xs font-normal tabular-nums text-stone-500">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
