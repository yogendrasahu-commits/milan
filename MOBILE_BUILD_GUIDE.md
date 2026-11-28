# MILAN PLATFORM — MOBILE APPLICATIONS BUILD GUIDE
### Android (Google Play) & iPhone (Apple App Store)

MILAN utilizes **Capacitor 7** to distribute the single shared high-performance React application codebase as native mobile applications on Android and iOS.

---

## 1. Prerequisites

### For Android:
- Android Studio Ladybug (or Hedgehog+)
- Android SDK (API 34 / 35)
- Java Development Kit (JDK 17 or 21)

### For iOS:
- macOS with Xcode 15+ installed
- Apple Developer Account (for code signing and distribution)
- CocoaPods (`sudo gem install cocoapods`)

---

## 2. Android Build Workflow (APK & Release AAB)

### Step 1: Build the Web Bundle & Sync Native Assets
```bash
npm run build
npx cap sync android
```

### Step 2: Open Project in Android Studio
```bash
npx cap open android
```
Or open the `android/` directory directly inside Android Studio.

### Step 3: Build Debug APK for Testing
1. In Android Studio, select **Build > Build Bundle(s) / APK(s) > Build APK(s)**.
2. Once complete, locate the debug APK at:
   `android/app/build/outputs/apk/debug/app-debug.apk`
3. Install on any physical device or emulator via ADB:
   ```bash
   adb install android/app/build/outputs/apk/debug/app-debug.apk
   ```

### Step 4: Build Signed Release Android App Bundle (.aab) for Google Play
1. In Android Studio, go to **Build > Generate Signed Bundle / APK**.
2. Choose **Android App Bundle (.aab)**.
3. Select or create your keystore file (`milan-release-key.jks`).
4. Enter password, alias (`milan_key`), and key password.
5. Select **Release** build variant.
6. The generated `.aab` file will be located at:
   `android/app/release/app-release.aab`
7. Upload this bundle to Google Play Console under **Production > Create new release**.

---

## 3. iPhone / iOS Build Workflow (Xcode Archive & IPA)

### Step 1: Sync iOS Project
```bash
npm run build
npx cap sync ios
```

### Step 2: Open Project in Xcode
```bash
npx cap open ios
```
Or open `ios/App/App.xcworkspace` in Xcode on macOS.

### Step 3: Configure Signing & Capabilities
1. In Xcode, click on the **App** project in the left navigator.
2. Under **Signing & Capabilities**:
   - Check **Automatically manage signing**.
   - Select your **Apple Developer Team**.
   - Bundle Identifier: `com.milan.app`.
3. Verify the following capabilities are enabled:
   - **Push Notifications** (APNs)
   - **Background Modes** (Audio, Remote notifications)

### Step 4: Build Archive & Distribute via TestFlight / App Store
1. Set the target destination to **Any iOS Device (arm64)**.
2. Select **Product > Archive**.
3. Once the archive succeeds, the Organizer window will appear.
4. Click **Distribute App > App Store Connect**.
5. Select **Upload** to submit directly to TestFlight and Apple App Store Review.

---

## 4. Mobile Deep Linking Scheme

MILAN is configured with the custom scheme `milan://`:
- `milan://matches` -> Opens matches hub
- `milan://messages/:id` -> Directly opens conversation
- `milan://discover` -> Opens discovery swipe deck
