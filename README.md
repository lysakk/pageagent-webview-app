# 🌐 PageAgent WebView App

React Native + Expo ile oluşturulmuş, WebView içinde Page Agent çalıştıran mobil uygulama.

## ✨ Özellikler

- ✅ React Native WebView entegrasyonu
- ✅ Page Agent otomatik enjeksiyonu
- ✅ İki farklı mod (Basit & Gelişmiş)
- ✅ DOM değişimlerinde WebView koruması
- ✅ Performans optimizasyonları
- ✅ Cross-platform (iOS & Android)

## 📦 Kurulum

### Gereksinimler

- Node.js 18+
- npm veya yarn
- Expo CLI
- Android Studio (Android için) veya Xcode (iOS için)

### Adımlar

```bash
# Projeyi klonla
git clone https://github.com/KULLANICI_ADIN/pageagent-webview-app.git
cd pageagent-webview-app

# Bağımlılıkları yükle
npm install

# Uygulamayı başlat
npx expo start

# Android'de çalıştır
npx expo start --android

# iOS'da çalıştır (sadece macOS)
npx expo start --ios
```

## 🚀 Kullanım

### Basit Mod (App.jsx)

```javascript
// Ana dosya olarak App.jsx kullanılır
// Sadece WebView + Page Agent
```

### Gelişmiş Mod (AppAdvanced.jsx)

```bash
# App.jsx yerine AppAdvanced.jsx kullanmak için:
mv App.jsx App.backup.jsx
cp AppAdvanced.jsx App.jsx
npx expo start
```

**Gelişmiş mod özellikleri:**
- URL çubuğu
- Geri/İleri navigasyon
- Yenileme butonu
- Gerçek zamanlı URL takibi

## 🔧 Yapılandırma

### Başlangıç URL'ini Değiştirme

```javascript
// App.jsx veya AppAdvanced.jsx içinde
const [currentUrl, setCurrentUrl] = useState('https://istediginiz-site.com');
```

### Page Agent Versiyonu

```javascript
// Page Agent versiyonunu değiştirmek için:
s.src = 'https://cdn.jsdelivr.net/npm/page-agent@1.5.11/dist/iife/page-agent.demo.js';
```

## 📱 Fiziksel Cihazda Test

```bash
# QR kod ile test
npx expo start --tunnel

# Expo Go uygulamasını telefonunuza yükleyin
# QR kodu tarayın
```

## 🏗️ Build

### Android APK

```bash
# Development build
eas build --platform android --profile preview

# Production build
eas build --platform android --profile production
```

### iOS IPA

```bash
# iOS build (macOS gerekli)
eas build --platform ios
```

## 🐛 Sorun Giderme

### WebView Resetleniyor

Bu proje DOM değişimlerinde WebView'ın resetlenmesini önlemek için optimize edilmiştir:
- `useCallback` ile fonksiyonlar sabitlenir
- `useMemo` ile objeler cache'lenir
- WebView cache aktif

### Metro Bundler Hatası

```bash
# Cache temizle
npx expo start --clear

# node_modules'u yeniden yükle
rm -rf node_modules
npm install
```

## 📖 Proje Yapısı

```
pageagent-webview-app/
├── App.jsx                 # Ana uygulama (Basit mod)
├── AppAdvanced.jsx         # Gelişmiş mod (URL bar + nav)
├── app.json                # Expo yapılandırması
├── package.json            # Bağımlılıklar
├── babel.config.js         # Babel ayarları
└── README.md              # Bu dosya
```

## 🔗 Page Agent

Bu proje [Page Agent](https://www.npmjs.com/package/page-agent) kullanmaktadır.

Page Agent, web sayfalarında otomatik inject edilen bir JavaScript kütüphanesidir.

## 📄 Lisans

MIT License

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📞 İletişim

Sorularınız için issue açabilirsiniz.

## 🙏 Teşekkürler

- [React Native WebView](https://github.com/react-native-webview/react-native-webview)
- [Expo](https://expo.dev/)
- [Page Agent](https://www.npmjs.com/package/page-agent)

---

⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın!
