import Image from "next/image";

export function CardImage({ image }: { image: string }) {
  return (
    <div className="home-card-image">
      <Image src={`/images/home/${image}.webp`} fill alt=""
        sizes="(min-width: 1280px) 395px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
        className="object-cover" />
    </div>
  );
}
