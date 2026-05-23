import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/20 py-16 mt-auto">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-3 max-w-sm">
          <Link href="/" className="inline-block">
            <img
              src="/images/logo.png"
              alt="Unique Dental Care"
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="font-body-md text-[14px] text-on-surface-variant leading-relaxed">
            Redefining the dental experience through modern comfort, expert care, and a serene wellness sanctuary environment.
          </p>
        </div>
        
        <div className="flex flex-col md:items-end gap-6">
          <ul className="flex flex-wrap gap-6 font-body-md text-[14px] text-on-surface-variant">
            <li>
              <Link href="#" className="hover:text-primary transition-colors duration-200">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary transition-colors duration-200">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary transition-colors duration-200">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-primary transition-colors duration-200">
                Sitemap
              </Link>
            </li>
          </ul>
          
          <div className="font-body-md text-[13px] text-on-surface-variant">
            © {new Date().getFullYear()} Unique Dental Care. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
