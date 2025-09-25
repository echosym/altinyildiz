# Altın Yıldız - Supabase Entegrasyonu

Bu proje, Supabase ve Zustand ile güçlendirilmiş modern bir Next.js uygulamasıdır.

## Özellikler

- ✅ **Supabase Authentication** - Güvenli kullanıcı yönetimi
- ✅ **Zustand State Management** - Modern state yönetimi
- ✅ **Multi-language Support** - Türkçe, İngilizce, Almanca, Rusça, Arapça
- ✅ **Dark/Light Theme** - Sistem teması desteği
- ✅ **TypeScript** - Tip güvenliği
- ✅ **Tailwind CSS** - Modern styling
- ✅ **Shadcn UI** - Hazır bileşenler

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
pnpm install
```

2. Environment variables'ları ayarlayın:
```bash
cp .env.local.example .env.local
```

`.env.local` dosyasını düzenleyip Supabase bilgilerinizi ekleyin:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

3. Geliştirme sunucusunu başlatın:
```bash
pnpm dev
```

## Proje Yapısı

```
src/
├── app/                    # Next.js App Router
│   ├── auth/              # Authentication sayfaları
│   ├── dashboard/         # Dashboard sayfası
│   └── layout.tsx         # Root layout
├── components/            # React bileşenleri
│   ├── auth/             # Auth bileşenleri
│   └── ui/               # UI bileşenleri
├── hooks/                # Custom hooks
├── lib/                  # Utility fonksiyonları
│   └── supabase/         # Supabase konfigürasyonu
├── stores/               # Zustand stores
├── types/                # TypeScript tipleri
└── providers/            # Context providers
```

## Kullanım

### Authentication

```tsx
import { useAuth } from '@/hooks/useAuth'

function MyComponent() {
  const { user, signIn, signOut, loading } = useAuth()
  
  if (loading) return <div>Loading...</div>
  
  return (
    <div>
      {user ? (
        <button onClick={signOut}>Çıkış Yap</button>
      ) : (
        <button onClick={() => signIn('email', 'password')}>Giriş Yap</button>
      )}
    </div>
  )
}
```

### UI State Management

```tsx
import { useUI } from '@/hooks/useUI'

function MyComponent() {
  const { theme, language, setTheme, setLanguage } = useUI()
  
  return (
    <div>
      <button onClick={() => setTheme('dark')}>Dark Theme</button>
      <button onClick={() => setLanguage('en')}>English</button>
    </div>
  )
}
```

### Supabase Client

```tsx
import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

// Veri çekme
const { data, error } = await supabase
  .from('profiles')
  .select('*')
```

## Database Schema

Proje aşağıdaki tabloları kullanır:

### profiles
- `id` (uuid, primary key)
- `email` (text)
- `full_name` (text, nullable)
- `avatar_url` (text, nullable)
- `created_at` (timestamp)
- `updated_at` (timestamp)
- `language` (text)
- `theme` (text)

## Middleware

Proje, korumalı rotalar için middleware kullanır:
- `/dashboard` - Giriş yapmış kullanıcılar için
- `/admin` - Admin kullanıcılar için
- `/profile` - Profil sayfası

## Geliştirme

### Yeni Store Ekleme

```tsx
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useMyStore = create(
  persist(
    (set) => ({
      // state
      data: null,
      // actions
      setData: (data) => set({ data }),
    }),
    {
      name: 'my-store',
    }
  )
)
```

### Yeni Hook Ekleme

```tsx
import { useMyStore } from '@/stores/myStore'

export function useMyHook() {
  const { data, setData } = useMyStore()
  
  // custom logic
  
  return { data, setData }
}
```

## Lisans

MIT