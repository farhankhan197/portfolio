import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/lib/data";

const navItemsWithHome = [{ name: "Home", path: "/" }, ...navItems];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1440);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    handleResize();
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-40 flex justify-center pointer-events-none"
      >
        <nav
          style={{
            maxWidth: isScrolled ? `${viewportWidth}px` : "1024px",
          }}
          className={`pointer-events-auto flex w-full justify-center bg-background/80 backdrop-blur-md border border-foreground/20 transition-[max-width,margin,padding,border-radius,box-shadow] duration-500 ease-in-out ${
            isScrolled
              ? `mt-0 mx-0 rounded-none px-8 py-4 ${isOpen ? "shadow-none" : "shadow-md shadow-black/10 dark:shadow-black/40"}`
              : `mt-3 mx-4 rounded-xl px-6 py-3.5 ${isOpen ? "shadow-none" : "shadow-lg shadow-black/10 dark:shadow-black/40"}`
          }`}
        >
          <div className="flex justify-between items-center w-full max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Link
                href="/"
                className="text-base font-semibold text-foreground shining-text tracking-wide"
              >
                Starfield
              </Link>
            </motion.div>

            <motion.div
              className="hidden md:flex items-center space-x-6"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              {navItemsWithHome.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`transition-colors text-sm font-medium ${
                      isActive
                        ? "text-foreground underline underline-offset-4"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </motion.div>

            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <ModeToggle />
              <button
                onClick={handleToggleMenu}
                className="md:hidden"
                aria-label={isOpen ? "Close menu" : "Open menu"}
              >
                {isOpen ? (
                  <X className="h-6 w-6 text-foreground" />
                ) : (
                  <Menu className="h-6 w-6 text-foreground" />
                )}
              </button>
            </motion.div>
          </div>
        </nav>
      </motion.div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{
              scaleY: 0.9,
              borderRadius: 12,
              height: "0vh",
            }}
            animate={{
              scaleY: 1,
              borderRadius: 0,
              height: "100vh",
            }}
            exit={{
              scaleY: 0.9,
              borderRadius: 12,
              height: "0vh",
            }}
            transition={{
              duration: 0.2,
              ease: [0.4, 0.0, 0.2, 1],
            }}
            className="fixed top-0 left-0 flex flex-col items-center justify-center bg-background z-30 origin-top w-full"
          >
            {navItemsWithHome.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.2,
                  delay: i * 0.01,
                }}
                className="w-full text-center"
              >
                <Link
                  href={item.path}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-foreground block py-4 px-4 -mx-4 hover:bg-accent transition-colors"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}