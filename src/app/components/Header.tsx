"use client"
import Link from "next/link";
import { useRef, useState } from "react";
import { FaBars } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { useOutsideClick } from "../hooks/useOutsideClick";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const path = usePathname();
    const menuRef = useRef(null);

    const closeMenu = () => {
        setIsOpen(!isOpen);
    }
    useOutsideClick(menuRef, () => {
        if (isOpen) {
            setIsOpen(false);
        }
    });

    return (
        <header className="flex justify-between p-2 relative">
            <div className="logo"><Link href={'/'}>Logo</Link></div>
            <FaBars className="absolute right-2 cursor-pointer md:hidden" onClick={closeMenu} />
            {isOpen ? (
                <nav ref={menuRef}>
                    <ul className="flex flex-col gap-2 mt-6 absolute left-0 p-2 bg-background w-full">
                        <li ><Link href={'/'} className={path === "/" ? "active" : ""} onClick={closeMenu}>Home</Link></li>
                        <li><Link href={'/services'} className={path === "/services" ? "active" : ""} onClick={closeMenu}>Services</Link></li>
                        <li><Link href={'/about'} className={path === "/about" ? "active" : ""} onClick={closeMenu}>About</Link></li>
                        <li><Link href={'/contact'} className={path === "/contact" ? "active" : ""} onClick={closeMenu}>Contact</Link></li>
                    </ul>
                </nav>
            ) : (
                <nav>
                    <ul className="hidden md:flex gap-2">
                        <Link href={'/'} className={path === "/" ? "active" : ""}><li>Home</li></Link>
                        <Link href={'/services'} className={path === "/services" ? "active" : ""}><li>Services</li></Link>
                        <Link href={'/about'} className={path === "/about" ? "active" : ""}><li>About</li></Link>
                        <Link href={'/contact'} className={path === "/contact" ? "active" : ""}><li>Contact</li></Link>
                    </ul>
                </nav>
            )
            }
        </header>
    )
}