export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest text-tertiary font-label-sm text-label-sm w-full py-stack-sm border-t border-white/5 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-4">
        <p className="text-on-surface-variant text-center md:text-left">© 2024 Ahmed Mohamed Megahed. Built with precision.</p>
        <ul className="flex gap-6 items-center">
          <li>
            <a aria-label="LinkedIn" className="text-on-surface-variant hover:text-primary hover:translate-y-[-2px] transition-all flex items-center" href="#">
              <span className="material-symbols-outlined text-xl">share</span>
            </a>
          </li>
          <li>
            <a aria-label="GitHub" className="text-on-surface-variant hover:text-primary hover:translate-y-[-2px] transition-all flex items-center" href="#">
              <span className="material-symbols-outlined text-xl">code</span>
            </a>
          </li>
          <li>
            <a aria-label="Twitter" className="text-on-surface-variant hover:text-primary hover:translate-y-[-2px] transition-all flex items-center" href="#">
              <span className="material-symbols-outlined text-xl">chat</span>
            </a>
          </li>
          <li>
            <a aria-label="Dribbble" className="text-on-surface-variant hover:text-primary hover:translate-y-[-2px] transition-all flex items-center" href="#">
              <span className="material-symbols-outlined text-xl">palette</span>
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
