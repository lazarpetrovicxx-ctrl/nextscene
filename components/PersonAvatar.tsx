// =================================================================
// PERSON AVATAR - sa sliki opcijom
// =================================================================
//
// Nova verzija prikazuje sliku ako je dostupna, inače inicijale.

import Image from "next/image";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function PersonAvatar({
  name,
  imageUrl,
  size = "md",
}: {
  name: string;
  imageUrl?: string | null;
  size?: "sm" | "md" | "lg";
}) {
  const sizeMap = { sm: 32, md: 56, lg: 96 };
  const px = sizeMap[size];

  if (imageUrl) {
    return (
      <div className={`avatar avatar--${size} avatar--img`}>
        <Image
          src={imageUrl}
          alt={name}
          width={px}
          height={px}
          className="avatar-img"
        />
      </div>
    );
  }

  return (
    <div className={`avatar avatar--${size}`}>
      {getInitials(name)}
    </div>
  );
}
