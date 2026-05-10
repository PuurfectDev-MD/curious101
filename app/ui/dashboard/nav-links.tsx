'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";


const links = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Articles', href: '/dashboard/articles' },
    { name: 'Podcasts', href: '/dashboard/podcasts' },
];

export default function NavLinks() {
    const pathName = usePathname();
    return (
        <>
            {links.map((link) => {
                return (
                    <Link key={link.name} href={link.href} className={clsx("text-sm font-medium", pathName === link.href ? "text-blue-500" : "text-gray-700")}>
                        {link.name}
                    </Link>
                )
            })}
        </>
    )
}
