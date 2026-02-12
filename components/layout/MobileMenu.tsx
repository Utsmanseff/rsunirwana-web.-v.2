'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavItem } from '@/types';
import { ChevronDown, Calendar } from 'lucide-react';
import { isActiveLink } from '@/lib/navigation-utils';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export default function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const pathname = usePathname();

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop - untuk close menu ketika klik di luar */}
      <div 
        className="fixed inset-0 z-30 lg:hidden"
        onClick={onClose}
      />
      
      {/* Dropdown Menu */}
      <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 z-40 lg:hidden animate-in fade-in slide-in-from-top-2 duration-200">
        {/* Nav Items */}
        <nav className="max-h-[70vh] overflow-y-auto p-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = !item.children && isActiveLink(pathname, item.href, item.href === '/');
              
              const hasActiveChild = item.children?.some(child => {
                if (child.label.startsWith('Semua ')) {
                  return pathname === child.href;
                }
                return isActiveLink(pathname, child.href);
              });

              return (
                <li key={item.label}>
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleSubmenu(item.label)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 font-semibold transition-all ${
                          hasActiveChild
                            ? 'bg-success-50 text-success-700'
                            : 'text-gray-700 hover:bg-success-50'
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            openSubmenu === item.label ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {openSubmenu === item.label && (
                        <ul className="mt-1 space-y-1 pl-3 border-l-2 border-success-200 ml-4">
                          {item.children.map((child) => {
                            let isChildActive;
                            if (child.label.startsWith('Semua ')) {
                              isChildActive = pathname === child.href;
                            } else {
                              isChildActive = isActiveLink(pathname, child.href);
                            }
                            
                            return (
                              <li key={child.label}>
                                <Link
                                  href={child.href}
                                  onClick={onClose}
                                  className={`block rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                                    isChildActive
                                      ? 'bg-success-100 text-success-700 font-semibold'
                                      : 'text-gray-600 hover:bg-success-50 hover:text-success-700'
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={`block rounded-xl px-4 py-3 font-semibold transition-all ${
                        isActive
                          ? 'bg-success-50 text-success-700 shadow-sm'
                          : 'text-gray-700 hover:bg-success-50 hover:text-success-700'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          
          {/* Daftar Online Button */}
          <div className="mt-3 pt-3 border-b border-gray-200">
            <Link
              href="/pendaftaran"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-success px-6 py-3.5 font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <Calendar className="h-5 w-5" />
              Daftar Online
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}