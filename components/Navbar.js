export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/70 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto flex items-center justify-between py-4">
        <a href="#home" className="text-lg font-semibold gradient-text">
          Himani Priyadarshini
        </a>
        <nav className="hidden gap-6 md:flex text-sm text-navy/80">
          <a href="#home" className="hover:text-accent transition-colors duration-200">Home</a>
          <a href="#projects" className="hover:text-accent transition-colors duration-200">Projects</a>
          <a href="#skills" className="hover:text-accent transition-colors duration-200">Skills</a>
          <a href="#about" className="hover:text-accent transition-colors duration-200">About</a>
          <a href="#resume" className="hover:text-accent transition-colors duration-200">Resume</a>
        </nav>
        <a href="#projects" className="btn btn-primary md:hidden">Projects</a>
      </div>
    </header>
  );
}


