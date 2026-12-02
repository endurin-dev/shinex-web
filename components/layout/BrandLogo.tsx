import Image from "next/image";
import Link from "next/link";

type Props = {
  href?: string;
  admin?: boolean;
};

export default function BrandLogo({
  href = "/",
  admin = false,
}: Props) {
  return (
    <Link
      href={href}
      className={`brand-image-link ${
        admin ? "brand-image-link--admin" : ""
      }`}
      aria-label="ShineX Property Services home"
    >
      <Image
        src="/images/logo.jpg"
        alt="ShineX Property Services"
        width={220}
        height={82}
        priority
        className="brand-image"
      />
    </Link>
  );
}