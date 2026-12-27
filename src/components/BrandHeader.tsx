"use client";

import Link from "next/link";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useMizajStore } from "@/store/mizaj-store";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const primaryLinks = [
  ["Shop", "/shop"],
  ["Collections", "/collections"],
  ["Discover", "/discover"],
  ["Our Notes", "/our-notes"],
  ["Journal", "/journal"],
  ["About", "/about"]
] as const;

const mobileLinks = [
  ["Experience", "/experience"],
  ["Contact", "/contact"],
  ["FAQ", "/faq"]
] as const;

export default function BrandHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMounted, setThemeMounted] = useState(false);
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const cart = useMizajStore((state) => state.cart);
  const wishlist = useMizajStore((state) => state.wishlist);
  const setCartOpen = useMizajStore((state) => state.setCartOpen);
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    setThemeMounted(true);
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const openCart = () => {
    setMobileOpen(false);
    setCartOpen(true);
  };
  const isDark = themeMounted && resolvedTheme === "dark";

  return (
    <header className={`atelier-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="atelier-header-inner">
        <Link className="atelier-wordmark" href="/" aria-label="Mizaj home">
          <span className="atelier-mark" aria-hidden="true">M</span>
          <span><strong>MIZAJ</strong><small>THE SCENT ATELIER</small></span>
        </Link>

        <nav className="atelier-primary-nav" aria-label="Main navigation">
          {primaryLinks.map(([label, href]) => (
            <Link href={href} key={href} aria-current={isActive(href) ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="atelier-header-actions">
          <Button asChild variant="ghost" size="icon" className="atelier-icon-button atelier-desktop-action">
            <Link href="/search" aria-label="Search fragrances"><Search /></Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="atelier-icon-button atelier-desktop-action">
            <Link href="/account" aria-label="Your account"><UserRound /></Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="atelier-icon-button atelier-desktop-action">
            <Link href="/wishlist" aria-label={`Wishlist, ${wishlist.length} saved`}>
              <Heart /><span className="atelier-count">{wishlist.length}</span>
            </Link>
          </Button>
          <Button type="button" variant="ghost" className="atelier-bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag, ${count} items`}>
            <ShoppingBag /><span>Bag</span><b>{count}</b>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="atelier-icon-button atelier-theme-button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            disabled={!themeMounted}
          >
            {isDark ? <Sun /> : <Moon />}
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <Button type="button" variant="ghost" size="icon" className="atelier-menu-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation">
              <Menu />
            </Button>
            <SheetContent side="right" showCloseButton className="atelier-mobile-sheet">
              <SheetHeader className="atelier-mobile-sheet-header">
                <SheetTitle className="atelier-mobile-title">Explore Mizaj</SheetTitle>
                <SheetDescription>Find your next fragrance, or return to what you have saved.</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="atelier-mobile-links">
                {[["Home", "/"], ...primaryLinks, ...mobileLinks].map(([label, href]) => (
                  <Link href={href} key={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setMobileOpen(false)}>
                    {label}
                  </Link>
                ))}
              </nav>
              <div className="atelier-mobile-utilities">
                <Button asChild variant="outline" onClick={() => setMobileOpen(false)}><Link href="/search"><Search />Search</Link></Button>
                <Button asChild variant="outline" onClick={() => setMobileOpen(false)}><Link href="/account"><UserRound />Account</Link></Button>
                <Button asChild variant="outline" onClick={() => setMobileOpen(false)}><Link href="/wishlist"><Heart />Wishlist <span>{wishlist.length}</span></Link></Button>
                <Button type="button" onClick={openCart}><ShoppingBag />Shopping bag <span>{count}</span></Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
