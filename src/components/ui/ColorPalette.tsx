'use client'

import { Star, Palette, Copy, Check } from 'lucide-react'
import { useState } from 'react'

export function ColorPalette() {
    const [copiedColor, setCopiedColor] = useState<string | null>(null)

    const colors = [
        {
            name: 'Altınyıldız Gold',
            hex: '#FFD700',
            usage: 'Ana renk, logo, CTA butonları',
            classes: 'bg-altinyildiz-gold-500 text-white',
            variants: [
                { name: 'Gold 50', hex: '#fffef0', class: 'bg-altinyildiz-gold-50' },
                { name: 'Gold 100', hex: '#fffce0', class: 'bg-altinyildiz-gold-100' },
                { name: 'Gold 200', hex: '#fff8c1', class: 'bg-altinyildiz-gold-200' },
                { name: 'Gold 300', hex: '#fff382', class: 'bg-altinyildiz-gold-300' },
                { name: 'Gold 400', hex: '#ffea43', class: 'bg-altinyildiz-gold-400' },
                { name: 'Gold 500', hex: '#FFD700', class: 'bg-altinyildiz-gold-500' },
                { name: 'Gold 600', hex: '#e6c200', class: 'bg-altinyildiz-gold-600' },
                { name: 'Gold 700', hex: '#ccad00', class: 'bg-altinyildiz-gold-700' },
                { name: 'Gold 800', hex: '#b39900', class: 'bg-altinyildiz-gold-800' },
                { name: 'Gold 900', hex: '#998500', class: 'bg-altinyildiz-gold-900' },
            ]
        },
        {
            name: 'Altınyıldız Purple',
            hex: '#6A0DAD',
            usage: 'Destekleyici renk, vurgular',
            classes: 'bg-altinyildiz-purple-500 text-white',
            variants: [
                { name: 'Purple 50', hex: '#f5f0ff', class: 'bg-altinyildiz-purple-50' },
                { name: 'Purple 100', hex: '#ede0ff', class: 'bg-altinyildiz-purple-100' },
                { name: 'Purple 200', hex: '#dcc7ff', class: 'bg-altinyildiz-purple-200' },
                { name: 'Purple 300', hex: '#c4a3ff', class: 'bg-altinyildiz-purple-300' },
                { name: 'Purple 400', hex: '#a570ff', class: 'bg-altinyildiz-purple-400' },
                { name: 'Purple 500', hex: '#6A0DAD', class: 'bg-altinyildiz-purple-500' },
                { name: 'Purple 600', hex: '#5e0b9c', class: 'bg-altinyildiz-purple-600' },
                { name: 'Purple 700', hex: '#4f0a82', class: 'bg-altinyildiz-purple-700' },
                { name: 'Purple 800', hex: '#42096b', class: 'bg-altinyildiz-purple-800' },
                { name: 'Purple 900', hex: '#370857', class: 'bg-altinyildiz-purple-900' },
            ]
        },
        {
            name: 'Altınyıldız Gray',
            hex: '#2E2E2E',
            usage: 'Metin, arka plan',
            classes: 'bg-altinyildiz-gray-500 text-white',
            variants: [
                { name: 'Gray 50', hex: '#f7f7f7', class: 'bg-altinyildiz-gray-50' },
                { name: 'Gray 100', hex: '#e3e3e3', class: 'bg-altinyildiz-gray-100' },
                { name: 'Gray 200', hex: '#c8c8c8', class: 'bg-altinyildiz-gray-200' },
                { name: 'Gray 300', hex: '#a4a4a4', class: 'bg-altinyildiz-gray-300' },
                { name: 'Gray 400', hex: '#818181', class: 'bg-altinyildiz-gray-400' },
                { name: 'Gray 500', hex: '#2E2E2E', class: 'bg-altinyildiz-gray-500' },
                { name: 'Gray 600', hex: '#262626', class: 'bg-altinyildiz-gray-600' },
                { name: 'Gray 700', hex: '#1f1f1f', class: 'bg-altinyildiz-gray-700' },
                { name: 'Gray 800', hex: '#171717', class: 'bg-altinyildiz-gray-800' },
                { name: 'Gray 900', hex: '#0f0f0f', class: 'bg-altinyildiz-gray-900' },
            ]
        },
        {
            name: 'Altınyıldız Pink',
            hex: '#FF4F8B',
            usage: 'Vurgu rengi, özel elementler',
            classes: 'bg-altinyildiz-pink-500 text-white',
            variants: [
                { name: 'Pink 50', hex: '#fff1f3', class: 'bg-altinyildiz-pink-50' },
                { name: 'Pink 100', hex: '#ffe4e8', class: 'bg-altinyildiz-pink-100' },
                { name: 'Pink 200', hex: '#ffccd6', class: 'bg-altinyildiz-pink-200' },
                { name: 'Pink 300', hex: '#ffa3b8', class: 'bg-altinyildiz-pink-300' },
                { name: 'Pink 400', hex: '#ff7094', class: 'bg-altinyildiz-pink-400' },
                { name: 'Pink 500', hex: '#FF4F8B', class: 'bg-altinyildiz-pink-500' },
                { name: 'Pink 600', hex: '#e63d7a', class: 'bg-altinyildiz-pink-600' },
                { name: 'Pink 700', hex: '#c22d65', class: 'bg-altinyildiz-pink-700' },
                { name: 'Pink 800', hex: '#a02654', class: 'bg-altinyildiz-pink-800' },
                { name: 'Pink 900', hex: '#852547', class: 'bg-altinyildiz-pink-900' },
            ]
        }
    ]

    const copyToClipboard = async (hex: string) => {
        try {
            await navigator.clipboard.writeText(hex)
            setCopiedColor(hex)
            setTimeout(() => setCopiedColor(null), 2000)
        } catch (err) {
            console.error('Failed to copy: ', err)
        }
    }

    return (
        <div className="max-w-6xl mx-auto p-8">
            <div className="text-center mb-12">
                <div className="flex items-center justify-center mb-4">
                    <Palette className="w-8 h-8 text-altinyildiz-gold-500 mr-3" />
                    <h1 className="text-3xl font-bold text-foreground">Altınyıldız Kurumsal Renk Paleti</h1>
                </div>
                <p className="text-muted-foreground text-lg">
                    PROJECT_CONTENT.md'deki renk paletini Tailwind CSS'e entegre ettik
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {colors.map((color, index) => (
                    <div key={index} className="bg-card rounded-xl border shadow-lg p-6">
                        <div className="flex items-center mb-4">
                            <div className={`w-12 h-12 ${color.classes} rounded-lg flex items-center justify-center mr-4 shadow-lg`}>
                                <Star className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-foreground">{color.name}</h3>
                                <p className="text-muted-foreground">{color.usage}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {color.variants.map((variant, variantIndex) => (
                                <div key={variantIndex} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                                    <div className="flex items-center space-x-3">
                                        <div className={`w-8 h-8 ${variant.class} rounded border shadow-sm`}></div>
                                        <div>
                                            <div className="font-medium text-foreground">{variant.name}</div>
                                            <div className="text-sm text-muted-foreground font-mono">{variant.hex}</div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard(variant.hex)}
                                        className="p-2 hover:bg-accent rounded-lg transition-colors"
                                        title="Kopyala"
                                    >
                                        {copiedColor === variant.hex ? (
                                            <Check className="w-4 h-4 text-green-500" />
                                        ) : (
                                            <Copy className="w-4 h-4 text-muted-foreground" />
                                        )}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 bg-gradient-to-r from-altinyildiz-gold-50 to-altinyildiz-purple-50 dark:from-altinyildiz-gold-900/20 dark:to-altinyildiz-purple-900/20 rounded-xl p-8 border">
                <h3 className="text-2xl font-bold text-foreground mb-4">Kullanım Örnekleri</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                        <h4 className="font-semibold text-foreground mb-2">Logo ve Başlıklar</h4>
                        <div className="space-y-2">
                            <div className="text-altinyildiz-gold-500 font-bold">Altınyıldız Gold</div>
                            <div className="text-altinyildiz-purple-500 font-bold">Altınyıldız Purple</div>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                        <h4 className="font-semibold text-foreground mb-2">CTA Butonları</h4>
                        <div className="space-y-2">
                            <button className="w-full bg-altinyildiz-gold-500 hover:bg-altinyildiz-gold-600 text-white px-4 py-2 rounded-lg transition-colors">
                                Kayıt Ol
                            </button>
                            <button className="w-full bg-altinyildiz-purple-500 hover:bg-altinyildiz-purple-600 text-white px-4 py-2 rounded-lg transition-colors">
                                İletişim
                            </button>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border">
                        <h4 className="font-semibold text-foreground mb-2">Vurgu Elementleri</h4>
                        <div className="space-y-2">
                            <div className="bg-altinyildiz-pink-100 dark:bg-altinyildiz-pink-900/20 p-3 rounded-lg">
                                <div className="text-altinyildiz-pink-500 font-medium">Önemli Bilgi</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
