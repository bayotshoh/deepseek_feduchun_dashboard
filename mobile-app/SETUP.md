# O'rnatish va Ishga Tushirish Qo'llanmasi

## 1. Muhitni tayyorlash

### Node.js o'rnatish
1. [Node.js rasmiy saytiga](https://nodejs.org/) o'ting
2. LTS versiyasini yuklab oling va o'rnating
3. Terminal/CMD da tekshiring:
```bash
node --version
npm --version
```

### Expo CLI o'rnatish
```bash
npm install -g expo-cli
```

## 2. Android Development (Windows, macOS, Linux)

### Android Studio o'rnatish
1. [Android Studio](https://developer.android.com/studio) yuklab oling
2. O'rnatish jarayonida Android SDK ni tanlang
3. Android Virtual Device (AVD) yarating

### Environment Variables sozlash

**Windows:**
```
ANDROID_HOME = C:\Users\YourUsername\AppData\Local\Android\Sdk
Path += %ANDROID_HOME%\platform-tools
Path += %ANDROID_HOME%\tools
```

**macOS/Linux:**
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

## 3. iOS Development (faqat macOS)

### Xcode o'rnatish
1. Mac App Store dan Xcode yuklab oling
2. Command Line Tools o'rnating:
```bash
xcode-select --install
```

### CocoaPods o'rnatish
```bash
sudo gem install cocoapods
```

## 4. Loyihani ishga tushirish

### Loyihani klonlash
```bash
git clone <repository-url>
cd mobile-app
```

### Dependencies o'rnatish
```bash
npm install
# yoki
yarn install
```

### Development serverini ishga tushirish
```bash
npm start
# yoki
expo start
```

### Android'da ishga tushirish
```bash
# Emulator ishga tushirish
# Android Studio > AVD Manager > Run emulator

# Loyihani ishga tushirish
npm run android
```

### iOS'da ishga tushirish (macOS)
```bash
# iOS Simulator ishga tushirish
# Xcode > Open Developer Tool > Simulator

# Loyihani ishga tushirish
npm run ios
```

## 5. Fizik qurilmada test qilish

### Expo Go orqali
1. **Expo Go** ilovasini o'rnating:
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Loyihani ishga tushiring:
```bash
npm start
```

3. QR kodni skanerlang:
   - Android: Expo Go ilovasidagi "Scan QR Code"
   - iOS: Kamera ilovasi orqali

### USB orqali (Advanced)
```bash
# Android
adb devices  # Qurilma ulanganligini tekshirish
npm run android

# iOS (macOS)
npm run ios --device
```

## 6. Muammolarni hal qilish

### Metro Bundler muammosi
```bash
# Cache tozalash
expo start -c
# yoki
npm start -- --reset-cache
```

### Node modules muammosi
```bash
# node_modules o'chirish va qayta o'rnatish
rm -rf node_modules
npm install
```

### Android build muammosi
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS build muammosi
```bash
cd ios
pod install
cd ..
npm run ios
```

## 7. Production Build

### EAS Build (tavsiya etiladi)
```bash
# EAS CLI o'rnatish
npm install -g eas-cli

# Login
eas login

# Build konfiguratsiyasi
eas build:configure

# Android build
eas build --platform android --profile production

# iOS build
eas build --platform ios --profile production
```

### Classic Build
```bash
# Android APK
expo build:android -t apk

# Android AAB (Google Play uchun)
expo build:android -t app-bundle

# iOS
expo build:ios
```

## 8. Foydali buyruqlar

```bash
# Expo doctor (muammolarni tekshirish)
expo doctor

# Dependencies yangilash
npm update
expo upgrade

# Expo versiyasini tekshirish
expo --version

# Loglarni ko'rish
npx react-native log-android
npx react-native log-ios
```

## 9. VS Code Extensions (tavsiya)

1. **React Native Tools** - Microsoft
2. **ES7+ React/Redux/React-Native snippets**
3. **Prettier - Code formatter**
4. **ESLint**
5. **Auto Rename Tag**
6. **Path Intellisense**

## 10. Performance Optimization

### Bundle hajmini kamaytirish
```bash
# Production build uchun
expo build:android --release-channel production
expo build:ios --release-channel production
```

### Images optimallashtirish
- PNG/JPG o'rniga WebP ishlatish
- Rasmlarni siqish (TinyPNG, ImageOptim)
- Lazy loading ishlatish

## 11. Testing

### Unit tests
```bash
npm install --save-dev jest @testing-library/react-native
npm test
```

### E2E tests (Detox)
```bash
npm install --save-dev detox
```

## 12. Qo'shimcha resurslar

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Expo Forums](https://forums.expo.dev/)

---

Muammolar yuzaga kelsa, README.md faylidagi "Aloqa" bo'limiga murojaat qiling.
