import { motion } from 'framer-motion'
import { useTheme } from '../../hooks/useTheme'
import { cn } from '../../utils/cn'

export function ThemeToggleButton({ className }) {
  const { theme, isTransitioning, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      disabled={isTransitioning}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={cn(
        'relative inline-flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-all duration-300 cursor-pointer disabled:opacity-70',
        isDark
          ? 'border-[#334155] bg-[#152036] text-[#E0E8FF] hover:border-[#60A5FA]'
          : 'border-[#E4E0D8] bg-white text-[#141A24] hover:border-[#1A4B8C]',
        className
      )}
    >
      <span
        className={cn(
          'relative inline-flex h-5 w-5 items-center justify-center rounded-full text-xs transition-all duration-300',
          isDark
            ? 'bg-gradient-to-br from-[#A78BFA] to-[#7C3AED] shadow-[0_0_10px_rgba(124,58,237,0.45)]'
            : 'bg-gradient-to-br from-[#FDE68A] to-[#F59E0B] shadow-[0_0_10px_rgba(245,158,11,0.35)]'
        )}
        aria-hidden="true"
      >
        {isDark ? '🌙' : '☀️'}
      </span>
      <span className="hidden sm:inline">{isDark ? 'Dark' : 'Light'}</span>
    </motion.button>
  )
}
