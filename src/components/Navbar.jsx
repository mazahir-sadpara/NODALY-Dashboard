import { Menu } from "lucide-react";

const Navbar = ({ onMenuClick }) => {
  return (
    <div className='bg-white flex justify-between px-3 py-3 pr-4 pl-3 sm:pl-6 lg:pl-9 [box-shadow:0_0_0_1px_rgba(63,63,64,0.05)] [box-shadow:0_1px_3px_0_rgba(63,63,64,0.15)] z-10'>
      <div className="flex items-center gap-3">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
        >
          <Menu size={20} />
        </button>
        <img src="/logo.png" alt="" className="h-6 sm:h-auto" />
      </div>
      <div className='flex items-center gap-2 sm:gap-3'>
        <div className='h-8 w-8 p-2.5 rounded-full flex items-center justify-center text-white font-semibold text-sm bg-gradient-to-r from-[#8EC5C8] to-[#42979C] '>MW</div>
        <span className='font-poppins font-semibold text-xs leading-4 tracking-normal hidden sm:inline'>Mindful Wellness Center</span>
      </div>
    </div>
  )
}

export default Navbar
