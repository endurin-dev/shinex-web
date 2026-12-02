import Link from "next/link";
type Props = { href: string; children: React.ReactNode; variant?: "primary" | "outline" | "light"; className?: string };
export default function Button({ href, children, variant = "primary", className = "" }: Props) {
  return <Link className={`button button--${variant} ${className}`} href={href}>{children}</Link>;
}
