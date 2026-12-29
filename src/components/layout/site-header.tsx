"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";

import { ChevronRightIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/icons";

import { isActive, type NavItem } from "./nav-items";

/** From this width the whole menu fits in the bar (`--breakpoint-laptop`). */
const FULL_MENU_QUERY = "(min-width: 1080px)";

/**
 * "Bel Norra" in the header goes to the contact page with the number, so a
 * click on a laptop does not open a calling app.
 */
const CALL_HREF = "/contact#bellen";

export interface SiteHeaderProps {
  /** The links in the bar on a laptop. */
  readonly items: readonly NavItem[];
  /** The links in the fold-out menu on a phone or tablet. */
  readonly menuItems: readonly NavItem[];
  /** The main button. */
  readonly action: NavItem;
  readonly signIn: NavItem;
  readonly phoneNumber: string;
  readonly labels: {
    readonly home: string;
    readonly mainMenu: string;
    readonly menu: string;
    readonly openMenu: string;
    readonly closeMenu: string;
    /** "Bel", next to the phone icon on a phone. */
    readonly callShort: string;
    /** "Bel Norra op 06-…", for screen readers. */
    readonly call: string;
  };
}

/**
 * The header of every page. On a laptop all links stand in the bar; on a
 * tablet or phone there are two buttons, call and "Menu". The menu closes with
 * the same button, a link, a tap beside it, Escape (focus goes back to the
 * button) or when the screen becomes wide enough for the full bar.
 */
export function SiteHeader({
  items,
  menuItems,
  action,
  signIn,
  phoneNumber,
  labels,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const wide = window.matchMedia(FULL_MENU_QUERY);
    const onWide = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const current = (item: NavItem) => (isActive(item, pathname) ? "page" : undefined);

  return (
    <header ref={headerRef} className="site-header" data-print="hide">
      <div className="wrap site-bar">
        <Link href="/" aria-label={labels.home} className="wordmark" onClick={close}>
          norra
        </Link>
        <nav aria-label={labels.mainMenu} className="main-nav">
          {items.map((item) => (
            // The information pages are rarely the next click; no prefetch on every page view.
            <Link key={item.href} href={item.href} prefetch={false} aria-current={current(item)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href={CALL_HREF} prefetch={false} aria-label={labels.call} className="phone-wide">
          <PhoneIcon />
          {phoneNumber}
        </Link>
        <Link href={action.href} prefetch={false} aria-current={current(action)} className="button">
          {action.label}
        </Link>
        <div className="quick">
          <Link href={CALL_HREF} prefetch={false} aria-label={labels.call} onClick={close}>
            <PhoneIcon />
            <span className="quick-number">{phoneNumber}</span>
            <span className="quick-word">{labels.callShort}</span>
          </Link>
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => {
              setOpen(!open);
            }}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
            {open ? labels.closeMenu : labels.openMenu}
          </button>
        </div>
      </div>
      <div id={menuId} className="site-menu" hidden={!open}>
        <nav aria-label={labels.menu} className="wrap">
          <ul>
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  aria-current={current(item)}
                  onClick={close}
                >
                  {item.label}
                  <ChevronRightIcon />
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-actions">
            <Link href={action.href} prefetch={false} className="button" onClick={close}>
              {action.label}
            </Link>
            <Link
              href={signIn.href}
              prefetch={false}
              className="button button-outline"
              onClick={close}
            >
              {signIn.label}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
