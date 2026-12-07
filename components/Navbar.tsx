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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <motion.div
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className={`fixed left-0 right-0 flex justify-center z-40 transition-all duration-300 mx-auto ${isScrolled
            ? `top-0 px-6 py-3.5 bg-background/80 backdrop-blur-md border-b border-border/60 ${isOpen ? "shadow-none" : "shadow-sm"} rounded-none`
            : `top-3 max-w-5xl px-6 py-3.5 bg-background/75 backdrop-blur-md border border-border/50 ${isOpen ? "shadow-none" : "shadow-md"} rounded-xl`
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
              className="font-mono text-sm font-semibold text-foreground shining-text tracking-tight"
            >
              farhankhan.site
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
            transition={{ duration: 0.5, delay: 0.3 }}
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