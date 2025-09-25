import Link from "next/link"

export default function Header() {
  return (
    <header className="bg-white shadow-lg py-4 px-6 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center">
        <Link href="/" className="text-2xl font-bold text-gray-800 flex items-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-6 w-6 text-[var(--coral-accent)]"
          >
            <path d="M4 12V2H2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2h-2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
            <path d="M18 2H6v2h12V2z" />
            <path d="M12 14v8" />
            <path d="M8 18h8" />
          </svg>
          EventHub
        </Link>
      </div>
      <nav className="hidden md:flex space-x-6">
        <Link href="#" className="text-gray-600 hover:text-[var(--coral-accent)] transition-colors">
          Events
        </Link>
        <Link href="#" className="text-gray-600 hover:text-[var(--coral-accent)] transition-colors">
          About
        </Link>
        <Link href="#" className="text-gray-600 hover:text-[var(--coral-accent)] transition-colors">
          Contact
        </Link>
      </nav>
      <button className="bg-[var(--coral-accent)] hover:bg-opacity-90 text-white font-bold py-2 px-4 rounded-full shadow-lg transition-all">
        Login
      </button>
    </header>
  )
}
