# Talki móvil (Android e iOS)

App nativa hecha con Capacitor. Abre Talki desde producción (`https://talki-tb2.vercel.app`), así que el backend, la sesión y el coach en vivo son los mismos que en la web. Pide permiso de micrófono y cámara para practicar. Sin conexión muestra la página offline de `www/`.

## Android (APK)

```bash
cd mobile
npm install
npm run android:apk
```

El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`. Se instala en el celular activando «Instalar apps desconocidas».

## iOS

```bash
cd mobile
npm install
npx cap sync ios
npm run ios:open
```

En Xcode elige un simulador o tu iPhone y pulsa Run. Para un iPhone físico hace falta firmar con tu Apple ID.

## Íconos

Las imágenes base están en `assets/`. Para regenerarlas:

```bash
npx capacitor-assets generate --iconBackgroundColor '#f97316' --splashBackgroundColor '#0b0b12'
```
