type BookCoverProps = {
  src: string;
  className?: string;
};

export function BookCover({ src, className = 'rounded-2xl' }: BookCoverProps) {
  return (
    <img
      className={`block w-full aspect-3/4 object-cover ${className}`}
      src={src}
      alt=""
    />
  );
}
