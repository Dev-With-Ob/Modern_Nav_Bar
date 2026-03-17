import { Github, Youtube, Twitter } from "lucide-react"

const NavIcons: React.FC = () => {
  const icons = [Github, Youtube, Twitter]

  return (
    <div className="flex items-center gap-4">
      {icons.map((Icon, i) => (
        <Icon
          key={i}
          className="w-5 h-5 text-gray-300 hover:text-yellow-500 transition duration-300 cursor-pointer"
        />
      ))}
    </div>
  )
}

export default NavIcons