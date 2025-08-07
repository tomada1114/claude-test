import React from 'react';
import { Bot, Mail, Phone, MapPin, Twitter, Facebook, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: '機能', href: '#features' },
      { label: '料金', href: '#pricing' },
      { label: 'API', href: '#' },
      { label: '統合', href: '#' },
    ],
    company: [
      { label: '会社概要', href: '#' },
      { label: 'チーム', href: '#' },
      { label: 'キャリア', href: '#' },
      { label: 'ニュース', href: '#' },
    ],
    support: [
      { label: 'ヘルプセンター', href: '#' },
      { label: 'ドキュメント', href: '#' },
      { label: 'システム状況', href: '#' },
      { label: 'お問い合わせ', href: '#contact' },
    ],
    legal: [
      { label: 'プライバシーポリシー', href: '#' },
      { label: '利用規約', href: '#' },
      { label: 'セキュリティ', href: '#' },
      { label: 'GDPR', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="bg-gray-900 text-white dark:bg-gray-950">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Bot className="w-8 h-8 text-blue-400 dark:text-blue-300" />
              <span className="text-xl font-bold">AI Assist Pro</span>
            </div>
            <p className="text-gray-400 dark:text-gray-500 mb-6 leading-relaxed">
              次世代のAIカスタマーサポートソリューションで、
              お客様のビジネスを成功に導きます。
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-gray-800 dark:bg-gray-700 hover:bg-blue-600 dark:hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-white dark:text-gray-100">製品</h3>
                <ul className="space-y-2">
                  {footerLinks.product.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-white dark:text-gray-100">会社</h3>
                <ul className="space-y-2">
                  {footerLinks.company.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-white dark:text-gray-100">サポート</h3>
                <ul className="space-y-2">
                  {footerLinks.support.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-4 text-white dark:text-gray-100">法的情報</h3>
                <ul className="space-y-2">
                  {footerLinks.legal.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-200 transition-colors duration-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 dark:border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-gray-400 dark:text-gray-500 text-sm">
                © {currentYear} AI Assist Pro株式会社. All rights reserved.
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              <div className="flex items-center text-gray-400 dark:text-gray-500 text-sm">
                <Mail className="w-4 h-4 mr-2" />
                contact@aiassistpro.jp
              </div>
              <div className="flex items-center text-gray-400 dark:text-gray-500 text-sm">
                <Phone className="w-4 h-4 mr-2" />
                03-1234-5678
              </div>
              <div className="flex items-center text-gray-400 dark:text-gray-500 text-sm">
                <MapPin className="w-4 h-4 mr-2" />
                東京都千代田区
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;