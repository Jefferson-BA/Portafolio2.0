import Image from 'next/image';
import Link from 'next/link';

export default function Logo() {
  return (
    <Link className="site-logo" href="/" aria-label="Jefferson, inicio">
      <Image src="/images/logo.png" alt="Logo de Jefferson" fill sizes="104px" className="site-logo-image" />
    </Link>
  );
}
