# Logistika Mobile - Yuk Tashish Boshqaruv Ilovasi

Android va iOS uchun cross-platform mobil ilova - logistika va kargo sohasiga mo'ljallangan foydalanuvchi shaxsiy kabineti.

## 📱 Ilova haqida

Bu ilova yuk tashish va logistika operatsiyalarini boshqarish uchun zamonaviy mobil yechim. React Native va Expo yordamida ishlab chiqilgan.

## ✨ Asosiy funksiyalar

### 1. Kirish va Ro'yxatdan o'tish
- Telefon raqami orqali kirish
- Yangi foydalanuvchi ro'yxatdan o'tishi
- Parolni tiklash imkoniyati
- Ilova davlatini eslab qolish

### 2. Bosh Sahifa (Dashboard)
- Umumiy statistika ko'rinishi
- Jami yuklar, yo'ldagi yuklar, yetkazilgan yuklar
- Tezkor harakatlar (yangi yuk, qidirish, kuzatish, hisobotlar)
- Haftalik statistika grafiklari
- So'nggi yuklar ro'yxati
- Filtrlash imkoniyati

### 3. Yuklar Boshqaruvi
- Barcha yuklar ro'yxati
- Qidirish funksiyasi
- Holat bo'yicha filtrlash (Yo'lda, Kutilmoqda, Yetkazilgan)
- Har bir yuk uchun batafsil ma'lumot
- Yangi yuk qo'shish

### 4. Jonli Kuzatuv (Tracking)
- Real vaqtda yukni kuzatish
- Xarita orqali joylashuvni ko'rish
- Marshrutning bosqichlari
- Haydovchi ma'lumotlari
- Progress bar
- Taxminiy yetkazish vaqti

### 5. Foydalanuvchi Profili
- Shaxsiy ma'lumotlar
- Statistika
- Sozlamalar (bildirishnomalar, tungi rejim, til)
- Yordam va qo'llab-quvvatlash
- Xavfsizlik sozlamalari

## 🚀 O'rnatish va ishga tushirish

### Talablar
- Node.js (v14 yoki yuqori)
- npm yoki yarn
- Expo CLI
- Android Studio (Android uchun) yoki Xcode (iOS uchun)

### 1. Loyihani yuklab olish
```bash
cd mobile-app
```

### 2. Paketlarni o'rnatish
```bash
npm install
# yoki
yarn install
```

### 3. Ilovani ishga tushirish

#### Development rejimida
```bash
npm start
# yoki
expo start
```

#### Android emulatorida
```bash
npm run android
```

#### iOS simulatorida (faqat macOS)
```bash
npm run ios
```

#### Fizik qurilmada test qilish
1. Expo Go ilovasini App Store yoki Google Play'dan yuklab oling
2. `npm start` buyrug'ini bajaring
3. QR kodni Expo Go ilovasi orqali skanerlang

## 📂 Loyiha Tuzilmasi

```
mobile-app/
├── App.js                          # Asosiy kirish nuqtasi
├── index.js                        # Root komponent
├── app.json                        # Expo konfiguratsiyasi
├── package.json                    # Dependencies
├── babel.config.js                 # Babel konfiguratsiyasi
│
├── src/
│   ├── constants/
│   │   └── theme.js               # Ranglar, o'lchamlar, shriftlar
│   │
│   ├── navigation/
│   │   └── BottomTabNavigator.js  # Bottom navigation
│   │
│   └── screens/
│       ├── LoginScreen.js          # Kirish ekrani
│       ├── DashboardScreen.js      # Bosh sahifa
│       ├── DeliveriesScreen.js     # Yuklar ro'yxati
│       ├── TrackingScreen.js       # Kuzatish ekrani
│       └── ProfileScreen.js        # Profil ekrani
│
└── assets/                         # Rasmlar va ikonkalar
```

## 🎨 Dizayn Tizimi

### Ranglar
- **Primary**: #D32F2F (Qizil)
- **Dark Red**: #B71C1C
- **Light Red**: #EF5350
- **Success**: #4CAF50 (Yashil)
- **Warning**: #FF9800 (To'q sariq)
- **Info**: #2196F3 (Ko'k)

### Komponentlar
- Material Design prinsiplariga asoslangan
- Responsive dizayn
- Dark mode qo'llab-quvvatlash
- Smooth animatsiyalar

## 📦 Ishlatilgan texnologiyalar

- **React Native** - Cross-platform mobil framework
- **Expo** - Development va build tool
- **React Navigation** - Navigation library
- **Expo Linear Gradient** - Gradient effektlari
- **React Native Maps** - Xarita integratsiyasi
- **Vector Icons** - Ikonkalar

## 🔧 Build qilish

### Android APK
```bash
expo build:android
```

### iOS IPA
```bash
expo build:ios
```

### Yoki EAS Build yordamida
```bash
# EAS CLI o'rnatish
npm install -g eas-cli

# EAS bilan bog'lanish
eas login

# Android build
eas build --platform android

# iOS build
eas build --platform ios
```

## 📱 Ekran ko'rinishlari

### Asosiy ekranlar
1. **Login** - Kirish va ro'yxatdan o'tish
2. **Dashboard** - Bosh sahifa (statistika, tezkor harakatlar)
3. **Deliveries** - Yuklar ro'yxati va boshqaruvi
4. **Tracking** - Jonli kuzatuv va xarita
5. **Profile** - Foydalanuvchi profili va sozlamalar

## 🌐 Backend integratsiyasi

Hozirda ilova demo ma'lumotlar bilan ishlaydi. Backend integratsiyasi uchun:

1. `src/services/` papkasida API service yarating
2. Har bir ekranda API chaqiriqlarini qo'shing
3. State management uchun Redux yoki Context API ishlatish tavsiya etiladi

### API endpoints misoli
```javascript
// src/services/api.js
const BASE_URL = 'https://api.example.com';

export const deliveriesAPI = {
  getAll: () => fetch(`${BASE_URL}/deliveries`),
  getById: (id) => fetch(`${BASE_URL}/deliveries/${id}`),
  create: (data) => fetch(`${BASE_URL}/deliveries`, {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};
```

## 🔐 Xavfsizlik

- Parollar xavfsiz saqlanadi
- Token-based authentication
- Secure storage uchun `expo-secure-store` ishlatiladi
- API chaqiriqlarida HTTPS

## 🐛 Debug qilish

```bash
# React Native Debugger
npm install -g react-devtools

# Loglarni ko'rish
npx react-native log-android
npx react-native log-ios
```

## 📝 Litsenziya

MIT License

## 👥 Muallif

Logistika Development Team

## 📞 Aloqa

- Email: support@logistika.uz
- Telegram: @logistika_support
- Website: https://logistika.uz

---

**Eslatma**: Bu loyiha demo versiya hisoblanadi. Production uchun backend API, xavfsizlik choralari va batafsil test talab qilinadi.
