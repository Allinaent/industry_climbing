'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Mountain } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: '首页', href: '#home' },
    { label: '关于我们', href: '#about' },
    { label: '服务项目', href: '#services' },
    { label: '安全规程', href: '#safety' },
    { label: '客户评价', href: '#testimonials' },
    { label: '联系我们', href: '#contact' },
  ];

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-white/95 shadow-sm backdrop-blur-sm">
      <nav className="container-custom">
        <div className="flex h-16 items-center justify-between">
          <Link href="#home" className="flex items-center gap-2">
            <Mountain className="h-8 w-8 text-primary-600" />
            <span className="text-xl font-bold text-secondary-900">巅峰工业攀爬</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-secondary-600 transition-colors hover:text-primary-600"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="btn-primary text-sm"
            >
              免费咨询
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-secondary-600 hover:bg-secondary-100 md:hidden"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-secondary-100 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-secondary-600 transition-colors hover:text-primary-600"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary text-sm"
              >
                免费咨询
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
