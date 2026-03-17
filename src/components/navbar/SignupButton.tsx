import { motion } from "framer-motion"

interface SignupButtonProps {
  scrolled: boolean
}

const SignupButton: React.FC<SignupButtonProps> = ({ scrolled }) => {
  return (
    <motion.button
      className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-100 duration-300
      ${
        scrolled
          ? "bg-gradient-to-r from-amber-500 to-yellow-500 text-black"
          : "bg-black text-white"
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      Sign Up
    </motion.button>
  )
}

export default SignupButton