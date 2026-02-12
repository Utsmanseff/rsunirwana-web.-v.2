'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Phone, Clock, MapPin, ChevronDown, Calendar, Mail } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { usePathname } from 'next/navigation';
import { navItems } from './NavLinks';
import { isActiveLink } from '@/lib/navigation-utils';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 bg-white shadow-md ${
          isScrolled ? 'shadow-xl' : ''
        }`}
      >
        {/* Top Bar - Info Strip */}
        <div className={`border-b border-success-400/30 transition-all duration-300 ${
          isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'
        }`}>
          <div className="bg-gradient-success">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between py-2.5 text-sm text-white">
                <div className="flex items-center gap-6">
                  <a href="https://wa.me/6282150841882" className="flex items-center gap-2 hover:text-white/90 transition-colors group">
                    <div className="rounded-full bg-white/20 p-1.5 group-hover:bg-white/30 transition-colors">
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    <span className="hidden sm:inline font-medium">0821 5084 1882</span>
                  </a>
                  <div className="hidden md:flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5" />
                    <span className="font-medium">Jl. Panglima Batur, Banjarbaru</span>
                  </div>
                  <div className="hidden lg:flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="font-medium">official@rsunirwana.id</span>
                  </div>
                </div>
                <Link 
                  href="/emergency" 
                  className="flex items-center gap-2 bg-white text-red-600 hover:bg-red-50 px-4 py-1.5 rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
                >
                  <span className="animate-pulse">🚨</span>
                  <span className="hidden sm:inline">IGD 24 Jam</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img 
                  src="/images/RSU22Nirwana.webp" 
                  alt="RSU Nirwana Banjarbaru" 
                  className="h-14 w-auto object-contain transition-all group-hover:scale-105"
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <ul className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => {
                const isActive = !item.children && isActiveLink(pathname, item.href, item.href === '/');
                
                const hasActiveChild = item.children?.some(child => {
                  if (child.label.startsWith('Semua ')) {
                    return pathname === child.href;
                  }
                  return isActiveLink(pathname, child.href);
                });

                return (
                  <li
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {item.children ? (
                      <div>
                        <button 
                          className={`flex items-center gap-1.5 px-4 py-2.5 font-semibold transition-all rounded-xl group ${
                            hasActiveChild
                              ? 'text-success-700 bg-success-50 shadow-sm'
                              : 'text-gray-700 hover:text-success-600 hover:bg-success-50/50'
                          }`}
                        >
                          {item.label}
                          <ChevronDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
                        </button>
                        
                        {/* Dropdown Menu - Modern Style */}
                        {activeDropdown === item.label && (
                          <div className="absolute left-0 top-full pt-3 w-64 animate-in fade-in slide-in-from-top-2 duration-200">
                            <div className="bg-white rounded-2xl shadow-2xl border border-success-200/50 py-3 overflow-hidden">
                              {item.children.map((child) => {
                                let isChildActive;
                                if (child.label.startsWith('Semua ')) {
                                  isChildActive = pathname === child.href;
                                } else {
                                  isChildActive = isActiveLink(pathname, child.href);
                                }
                                
                                return (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    className={`block px-5 py-3 text-sm font-medium transition-all hover:translate-x-1 border-l-2 ${
                                      isChildActive
                                        ? 'bg-success-50 text-success-700 border-success-500 font-semibold'
                                        : 'text-gray-700 hover:bg-success-50 hover:text-success-700 border-transparent hover:border-success-500'
                                    }`}
                                  >
                                    {child.label}
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className={`block px-4 py-2.5 font-semibold transition-all rounded-xl ${
                          isActive
                            ? 'text-success-700 bg-success-50 shadow-sm'
                            : 'text-gray-700 hover:text-success-600 hover:bg-success-50/50'
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* CTA Buttons - More Prominent */}
            <div className="flex items-center gap-3">
              <Link
                href="/appointment"
                className="hidden md:inline-flex items-center gap-2 rounded-xl bg-gradient-success px-6 py-3 font-bold text-white shadow-lg hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
              >
                <Calendar className="h-5 w-5" />
                Buat Janji
              </Link>

              {/* Mobile Menu Button - TAMBAH RELATIVE POSITIONING */}
              <div className="lg:hidden relative">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="rounded-xl p-2.5 hover:bg-success-50 transition-colors border-2 border-transparent hover:border-success-200"
                >
                  <Menu className="h-6 w-6 text-gray-700" />
                </button>

                {/* Mobile Menu Dropdown */}
                <MobileMenu
                  isOpen={isMobileMenuOpen}
                  onClose={() => setIsMobileMenuOpen(false)}
                  navItems={navItems}
                />
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Spacer */}
      <div className={`transition-all duration-300 ${isScrolled ? 'h-19' : 'h-32.5'}`} />
    </>
  );
}