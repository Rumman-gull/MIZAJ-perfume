import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerGroups = [
  {
    title: "Discover",
    links: [["Shop all", "/shop"], ["Collections", "/collections"], ["Find your scent", "/discover"], ["The fragrance experience", "/experience"]]
  },
  {
    title: "The atelier",
    links: [["Our story", "/about"], ["Fragrance notes", "/our-notes"], ["Journal", "/journal"], ["Frequently asked questions", "/faq"]]
  },
  {
    title: "Customer care",
    links: [["Contact", "/contact"], ["Shipping", "/shipping-policy"], ["Returns", "/returns"], ["Your account", "/account"]]
  }
] as const;

export default function BrandFooter() {
  return (
    <footer className="atelier-footer">
      <div className="atelier-footer-main">
        <div className="atelier-footer-brand">
          <Link className="atelier-wordmark" href="/" aria-label="Mizaj home">
            <span className="atelier-mark" aria-hidden="true">M</span>
            <span><strong>MIZAJ</strong><small>THE SCENT ATELIER</small></span>
          </Link>
          <p>A considered way to explore fragrance, character, and personal expression.</p>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            {group.links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </nav>
        ))}
      </div>
      <Separator className="atelier-footer-rule" />
      <div className="atelier-footer-bottom">
        <span>© 2026 Mizaj Perfume</span>
        <div>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
        <span>Crafted for the senses.</span>
      </div>
    </footer>
  );
}
