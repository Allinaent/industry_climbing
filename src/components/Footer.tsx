"use client";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
} from "lucide-react";

const footerLinks = {
  services: [
    { label: "高空窗户清洁", href: "#services" },
    { label: "建筑外墙维护", href: "#services" },
    { label: "高空粉刷涂装", href: "#services" },
    { label: "设备安装维修", href: "#services" },
    { label: "高空检测勘察", href: "#services" },
  ],
  company: [
    { label: "关于我们", href: "#about" },
    { label: "安全保障", href: "#safety" },
    { label: "客户评价", href: "#testimonials" },
    { label: "联系我们", href: "#contact" },
  ],
  support: [
    { label: "服务流程", href: "#" },
    { label: "常见问题", href: "#" },
    { label: "服务协议", href: "#" },
    { label: "隐私政策", href: "#" },
  ],
};

const socialLinks = [
  { icon: Globe, href: "#", label: "Website" },
  { icon: Globe, href: "#", label: "Social" },
  { icon: Globe, href: "#", label: "Media" },
  { icon: Globe, href: "#", label: "Network" },
];

export default function Footer() {
  const handleNavClick = (href: string) => {
    if (href.startsWith("#")) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-secondary-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">高</span>
              </div>
              <span className="font-bold text-xl">高空先锋</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              专业工业攀爬服务团队，致力于为客户提供安全、高效、可靠的高空作业解决方案。十年行业经验，零事故记录。
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-4 h-4 text-primary-500" />
                <span>400-888-8888</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-4 h-4 text-primary-500" />
                <span>contact@gaokong.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <MapPin className="w-4 h-4 text-primary-500" />
                <span>北京市朝阳区建国路88号</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-400">
                <Clock className="w-4 h-4 text-primary-500" />
                <span>周一至周日 8:00-20:00</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">服务项目</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">关于公司</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6">帮助支持</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-primary-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 高空先锋. 保留所有权利.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:bg-primary-600 hover:text-white transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
