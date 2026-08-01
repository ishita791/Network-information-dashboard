# 🌐 My Network Information Dashboard

A production-ready, futuristic, and fully responsive real-time network information dashboard built with clean **HTML5**, **CSS3**, and **Vanilla JavaScript**. 

View real-time IP metadata, geographic location, ISP details, browser specs, operating system details, device capabilities, screen resolutions, live timezone clock, connection speeds, online status, and user agent parameters in a sleek SaaS dashboard UI.

![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Build](https://img.shields.io/badge/Status-Production%20Ready-emerald.svg)
![Deployment](https://img.shields.io/badge/Vercel-Compatible-black.svg)

---

## ✨ Features

- **🌐 Public IP Detection**: Displays IPv4 address, IP type, with quick copy and live refresh functionality.
- **📍 Precise Location Metadata**: Identifies country (with flag emoji), region, city, postal code, latitude, and longitude with direct OpenStreetMap links.
- **📡 ISP & Network Info**: Detects ISP name, Organization, and Autonomous System Number (ASN).
- **🌐 Browser Recognition**: Automatically detects browser name (Chrome, Firefox, Safari, Edge, Opera, Brave, Vivaldi), version, and rendering engine.
- **💻 OS & Architecture**: Detects Windows 11/10, macOS, Linux, Android, iOS, ChromeOS, and 64-bit / ARM architectures.
- **📱 Device Capabilities**: Identifies device category (Desktop, Tablet, Mobile), touch support, CPU core count, and RAM estimate.
- **🖥️ Screen & Viewport Metrics**: Real-time display of screen resolution, viewport size, Device Pixel Ratio (DPR), and color depth.
- **⏰ Live Timezone Clock**: Digital clock updating every second with UTC offset and local date display.
- **📶 Network Connection Metrics**: Effective connection type (`4G`, `5G`, `Wi-Fi`), estimated downlink speed, and Round Trip Time (RTT).
- **🟢 Auto Online Status Detector**: Live event monitoring for online / offline status with pulsing glow badges.
- **🌐 Language & Platform Specs**: Displays primary browser language, preferences, platform string, cookie support, and Do Not Track state.
- **🔍 Expandable User Agent Box**: Displays shortened user agent with "Show More / Collapse" toggle and copy support.
- **⚡ Latency / Ping Gauge**: Real-time HTTP ping measurement to edge server in milliseconds.
- **📄 Export Report**: Export full network and device diagnostic details to a downloadable JSON report.
- **🎨 Futuristic SaaS Aesthetic**: Dark theme, glassmorphism, soft neon cyan/purple glows, skeleton loading states, and ripple click animations.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic elements, ARIA accessibility attributes, and clean layout structure.
- **CSS3**: CSS Custom Properties (Variables), CSS Grid (Responsive 4/3/2/1 column layout), Flexbox, Glassmorphism backdrop-filters, custom keyframe animations, and ripple effects.
- **Vanilla JavaScript (ES6+)**: Asynchronous Fetch API, Clipboard API, Screen / Navigator APIs, performance timings, and event listeners. Zero external framework dependencies.

---

## 📂 Folder Structure

```text
network-dashboard/
│
├── index.html          # Main HTML structure & dashboard cards
├── style.css           # Glassmorphism dark SaaS design & grid layout
├── script.js           # Core JS logic, API fetchers, and event handlers
├── README.md           # Comprehensive project documentation
├── vercel.json         # Vercel deployment configuration
├── .gitignore          # Git exclusion rules
│
└── assets/
      ├── favicon.png   # Glowing network emblem favicon
      ├── background.svg# Futuristic network grid vector background
      └── icons/        # SVG icon assets
            ├── globe.svg
            ├── wifi.svg
            └── shield.svg
```

---

## 📡 API Used

This application uses public CORS-enabled IP lookup APIs with automated fallback handling:
1. **[IPwhois](https://ipwho.is/)** (*Primary*): Free, high-speed, no API key required.
2. **[IPapi](https://ipapi.co/)** (*Fallback*): Automatic failover if primary endpoint is unreachable.

*Note: The app gracefully handles offline states and API rate limits without crashing.*

---

## 🚀 Running Locally

### Option 1: Live Server (VS Code)
1. Clone or download this repository.
2. Open the project folder in **VS Code**.
3. Right-click `index.html` and click **"Open with Live Server"**.

### Option 2: Direct Browser Opening
Simply double-click `index.html` in your file explorer or drag and drop it into any modern web browser.

### Option 3: Local Node / Vite Preview
```bash
# Install dependencies (if using npm script)
npm install

# Start local server
npm run dev
```

---

## 📤 GitHub Upload Instructions

1. Initialize git in the root folder:
   ```bash
   git init
   ```
2. Add all files and commit:
   ```bash
   git add .
   git commit -m "Initial commit of My Network Information Dashboard"
   ```
3. Link your remote repository and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/network-dashboard.git
   git push -u origin main
   ```

---

## ☁️ Vercel Deployment Instructions

1. Log in to [Vercel](https://vercel.com/).
2. Click **"Add New Project"** and import your GitHub repository.
3. Keep default settings (Framework Preset: **Other / Static**).
4. Click **Deploy**.
5. Your site will be live instantly with clean URLs configured via `vercel.json`.

---

## 🌐 Browser Compatibility

Tested and fully supported across all modern web browsers:
- **Google Chrome** (v80+)
- **Mozilla Firefox** (v75+)
- **Apple Safari** (v13+)
- **Microsoft Edge** (v80+)
- **Brave & Opera**

---

## 📝 License

This project is licensed under the **MIT License**.

Designed and Developed by **Ipsita Dash**.
