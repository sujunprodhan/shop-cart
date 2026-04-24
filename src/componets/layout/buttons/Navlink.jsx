'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navlink = ({ href, children }) => {
  const path = usePathname();

  const isActive = href === '/' ? path === '/' : path?.startsWith(href);

  return (
    <Link href={href} className={`${isActive ? 'text-green-500' : 'text-gray-700'} font-medium`}>
      {children}
    </Link>
  );
};

export default Navlink;
