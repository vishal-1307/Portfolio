import Link from "next/link";
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaThreads, FaXTwitter } from "react-icons/fa6";
import { site } from "@/content/site";

const profiles = [
  { name: "GitHub", href: site.github, Icon: FaGithub },
  { name: "LinkedIn", href: site.linkedin, Icon: FaLinkedin },
  { name: "Instagram", href: site.instagram, Icon: FaInstagram },
  { name: "X", href: site.x, Icon: FaXTwitter },
  { name: "Threads", href: site.threads, Icon: FaThreads },
  { name: "Facebook", href: site.facebook, Icon: FaFacebook },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <Link href="/#top">{site.name}</Link>
        <nav className="social-links" aria-label="Social profiles">
          {profiles.map(({ name, href, Icon }) => (
            <a key={name} href={href} aria-label={name} title={name} rel="me">
              <Icon aria-hidden="true" size={21} />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
