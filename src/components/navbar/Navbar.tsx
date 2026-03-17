import { motion } from "framer-motion"
import Logo from "./Logo"
import NavIcons from "./NavIcons"
import SignupButton from "./SignupButton"
import { useScrollNav } from "../../components/useScrollNav"

const Navbar: React.FC = () => {
  const scrolled = useScrollNav()

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center">

      <motion.nav
        animate={{
          width: scrolled ? "900px" : "100%",
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className={`flex items-center justify-between px-6 md:px-10 py-4 
        backdrop-blur-lg
        ${
          scrolled
            ? "border-2 border-amber-500  bg-gradient-to-r from-neutral-900 to-amber-500/30 transition-colors duration-100 rounded-full"
            : "bg-transparent border-amber-500"
        }`}
      >
        <Logo />

        <div className="flex items-center gap-6">
          <NavIcons />
          <SignupButton scrolled={scrolled} />
        </div>
      </motion.nav>

    </div>
  )
}

export default Navbar