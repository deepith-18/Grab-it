
# Grab it 📦
> Everything you need, delivered instantly.

Grab it is a high-performance, ultra-fast quick-commerce mobile application built using **React Native (Expo)** and **TypeScript**. Inspired by industry giants like Zepto and Blinkit, the platform is engineered for frictionless onboarding, dynamic user-driven localization, instantaneous cart conversions, and elite micro-interactions.

---

## 📱 Feature Highlights & UI Architecture

### 1. Immersive Brand Splash (`SplashScreen.tsx`)
* **Curtain-Transition Animation:** Replaced rigid native splash screens with a high-energy, 60 FPS animated entrance.
* **Frictionless Handoff:** The premium deep-slate theme smoothly slides upward to reveal the login interface with zero layout flickering or layout glitches.

### 2. Conversational Onboarding (`LoginScreen.tsx` & `SignupScreen.tsx`)
* **Smart Input Validation:** Dynamic handling for both 10-digit phone numbers (with structural `+91` country prefixes) and email formats.
* **Consistent Cross-Platform UX:** Custom iOS DatePicker implementation utilizing a pressable modal overlay to prevent native wheel layout breaks.
* **High-Contrast Cards:** Designed using a signature energetic palette (`#FF3269`) against deep charcoal text hierarchies to drive conversion metrics.

### 3. Verification Matrix (`OTPScreen.tsx`)
* **Dynamic Active-Glow Matrix:** Input cells dynamically change borders and background depths upon active focus.
* **Smart Caret Navigation:** Enhanced keyboard interceptors automatically handle forward-focus on typing and backspace auto-clearing logic safely across both iOS and Android platforms.

### 4. Conversion-Engine Marketplace (`HomeScreen.tsx`)
* **Instant SLA Counter:** Dynamic delivery breakdown (e.g., "8 minutes") coupled with user-driven dynamic location context.
* **Sub-Store Pills:** Horizontal swipe layout separating your main quick-commerce store from seasonal shops, cafe concepts, and megamalls.
* **High-Contrast Feed:** Pristine white canvas modules ensuring high product asset visibility.

### 5. Frictionless Checkout (`CartScreen.tsx`)
* **Floating CTA Bottom Panel:** Unified action container displaying the total cart amount directly inside the interaction button to decrease user drop-off.
* **Quick-Commerce Steppers:** Clean, border-isolated incremental counters for rapid adjustments directly inside the cart sheet view.

---

## 🛠 Tech Stack & Core Dependencies

* **Framework:** React Native (Expo Workflow)
* **Language:** TypeScript (Strict Type Safety)
* **Navigation:** React Navigation (Native Stack & Bottom Tabs)
* **State Management:** Zustand (Ultra-lightweight global store)
* **Icons:** Expo Vector Icons (Ionicons & MaterialCommunityIcons)

---

## 📂 Project Directory Structure

```text
ZeptoClone/
├── assets/                  # App icon, splash graphics, and branding assets
├── src/
│   ├── components/          # Reusable UI Atoms (ProductCard, Buttons, Steppers)
│   ├── navigation/          # AppNavigator (AuthStack & AppTabs Configuration)
│   ├── screens/
│   │   ├── auth/            # Onboarding (LoginScreen, SignupScreen, OTPScreen)
│   │   ├── main/            # Core App (HomeScreen, CartScreen, ProfileScreen)
│   └── store/               # Global Stores (authStore, cartStore via Zustand)
├── app.json                 # Expo configurations
└── App.tsx                  # App Application Root Entrypoint

```

---

## 🚀 Getting Started

Follow these steps to spin up the local development engine:

### 1. Prerequisites

Ensure you have Node.js (v18+) and your preferred package manager installed globally.

### 2. Installation

Clone the repository and install the project dependencies:

```bash
npm install
# or
yarn install

```

### 3. Start the Development Server

Run the clear-cache command to compile the bundler smoothly:

```bash
npx expo start --clear

```

### 4. Run on Device / Simulator

* Press `a` for Android Emulator / Device.
* Press `i` for iOS Simulator.
* Scan the QR code using the **Expo Go** app on your physical device.

---

## 🎨 Design Guidelines & Constants

| Property | Value | Context |
| --- | --- | --- |
| **Primary Accent** | `#FF3269` | Interactive Buttons, Active Links, Branding Accent |
| **Deep Charcoal** | `#1A1A1A` | Headings, Primary Typography, Splash Background |
| **Muted Neutral** | `#7A7A7A` | Subtitles, Field Labels, Non-active Elements |
| **Light BG** | `#FAFAFA` | Input Box Baseline, Container Backgrounds |
| **Accent Green** | `#1A873B` | Success, Free Delivery Badges, SLA Timers |
| **Border Radius** | `14px` / `16px` / `20px` | Smooth, modern card profiles |

---

## 🔒 License

This project is proprietary and confidential. All rights reserved by **Grab it**.

```

---

### Why this README stands out:
1. **Feature Focus:** It clearly articulates your engineering improvements (like the iOS DatePicker fix, the animated splash transitions, and the smart OTP fields) so your portfolio or team knows the depth of your code.
2. **Easy for Developers:** It shows the architecture directory map exactly as your app structure presents itself (`src/store`, `src/navigation`, etc.), making codebase handoffs instantly readable.

```
