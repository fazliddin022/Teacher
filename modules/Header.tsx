"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/teacher", label: "Teachers" },
  { href: "/students", label: "Students" },
  { href: "/debt", label: "Debt" },
];

const Header = () => {
  const path = usePathname();

  return (
    <div className="flex items-center gap-5 justify-center p-5 bg-black">
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href === "/teacher" ? "/teacher/main" : link.href}
          className={`font-semibold transition-colors ${
            path === link.href || path.startsWith(link.href + "/")
              ? "text-red-500"
              : "text-white hover:text-gray-300"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
};

export default Header;