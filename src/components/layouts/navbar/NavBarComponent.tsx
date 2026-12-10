"use client";
import { cn } from "cn";
import DesktopMenu from "./DesktopMenuComponent";
import MobileMenu from "./MobileMenuComponent";

const NavBarComponent = () => {
  return (
    <section className={cn("py-4")}>
      <div className="container">
        {/* Desktop Menu */}
        <DesktopMenu />

        {/* Mobile Menu */}
        <MobileMenu />
      </div>
    </section>
  );
};
export { NavBarComponent };