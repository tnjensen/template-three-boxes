import Link from "next/link";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa6";
import Hero from "./components/Hero";
import Main from "./components/Main";

export default function Home() {
  return (
    <div>
      <main className="min-h-screen">
        <Hero />
        <Main />
      </main>
      <footer className="flex justify-around items-center my-3">
        Copyright &copy; 2025
        <div className="footer-social flex gap-2">
          <Link href={'https://facebook.com'}><FaFacebook /></Link>
          <Link href={'https://instagram.com'}><FaInstagram /></Link>
          <Link href={'https://linkedin.com'}><FaLinkedin /></Link>
        </div>
      </footer>
    </div>
  );
}
