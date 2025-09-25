import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, ArrowRight, Star } from 'lucide-react'

export function Footer() {
    const quickLinks = [
        { name: 'Hakkımızda', href: '/hakkimizda' },
        { name: 'Voleybol Okulu', href: '/voleybol-okulu' },
        { name: 'Takımlar', href: '/takimlar' },
        { name: 'Haberler', href: '/haberler' },
        { name: 'İletişim', href: '/iletisim' }
    ]

    const socialLinks = [
        { name: 'Facebook', icon: Facebook, href: '#', color: 'hover:text-blue-400' },
        { name: 'Instagram', icon: Instagram, href: '#', color: 'hover:text-pink-400' },
        { name: 'Twitter', icon: Twitter, href: '#', color: 'hover:text-blue-300' },
        { name: 'YouTube', icon: Youtube, href: '#', color: 'hover:text-red-400' }
    ]

    return (
        <footer className="bg-slate-900 text-white">
            {/* Main Footer */}
            <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="relative">
                                <Image
                                    src="/images/logo-amblem.svg"
                                    alt="Altınyıldız İstanbul Spor Kulübü"
                                    width={48}
                                    height={48}
                                    className="w-12 h-12"
                                />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">Altınyıldız İstanbul</h3>
                                <p className="text-slate-400 font-medium">Spor Kulübü</p>
                            </div>
                        </div>

                        <p className="text-slate-300 mb-6 leading-relaxed max-w-md">
                            Gençlerin hayallerini umutla büyüten, sadece voleybol öğreten değil,
                            yaşam boyu yol gösterecek değerler kazandıran bir kulüp.
                        </p>

                        {/* Social Links */}
                        <div className="flex space-x-4">
                            {socialLinks.map((social, index) => {
                                const Icon = social.icon
                                return (
                                    <a
                                        key={index}
                                        href={social.href}
                                        className={`w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 transition-all duration-200 hover:bg-slate-700 ${social.color} cursor-pointer`}
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">Hızlı Linkler</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        href={link.href}
                                        className="text-slate-300 hover:text-yellow-400 transition-colors duration-200 flex items-center group cursor-pointer"
                                    >
                                        <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-6">İletişim</h4>
                        <div className="space-y-4">
                            <div className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-slate-300 font-medium">Soul Entertainment Spor Kompleksi</p>
                                    <p className="text-slate-400 text-sm">Koza Mahallesi 1638 sokak I blok No:21/2 İstanbul</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                                <div>
                                    <p className="text-slate-300 font-medium">0 505 566 05 05</p>
                                    <p className="text-slate-400 text-sm">Pazartesi - Cuma: 09:00 - 18:00</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                                <div>
                                    <p className="text-slate-300 font-medium">info@altinyildizsk.com</p>
                                    <p className="text-slate-400 text-sm">24 saat içinde yanıt</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-slate-800">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="text-slate-400 text-sm">
                            Copyright © {new Date().getFullYear()} Altınyıldız İstanbul Spor Kulübü. Tüm hakları saklıdır.
                        </div>

                        <div className="flex space-x-6 text-sm">
                            <Link href="/gizlilik" className="text-slate-400 hover:text-yellow-400 transition-colors cursor-pointer">
                                Gizlilik Politikası
                            </Link>
                            <Link href="/kullanim-kosullari" className="text-slate-400 hover:text-yellow-400 transition-colors cursor-pointer">
                                Kullanım Koşulları
                            </Link>
                            <Link href="/cerez-politikasi" className="text-slate-400 hover:text-yellow-400 transition-colors cursor-pointer">
                                Çerez Politikası
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Powered By Section */}
            <div className="border-t border-slate-800 py-4">
                <div className="container mx-auto px-4 text-center">
                    <p className="text-slate-500 text-xs">
                        Powered by: <span className="text-primary font-semibold">Echosym AI & Digital Agency</span> •
                        <span className="text-slate-400 ml-1">Made with ❤️ in Türkiye</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}
