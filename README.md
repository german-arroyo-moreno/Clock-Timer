# Clock & Timer

An elegant, premium clock and timer application built with Electron, Tailwind CSS, and vanilla JavaScript. Featuring a "Space Mono" aesthetic, deep UI customization, and robust multilingual support.

![Clock View](https://raw.githubusercontent.com/german-arroyo-moreno/Clock-Timer/refs/heads/main/docs/screenshot.png)

## Features

- **Multilingual Support**: Fully localized in 12 languages including English, Spanish, French, German, Italian, Portuguese, Greek, Chinese, Japanese, Catalan, Galician, and Basque.
- **Deep UI Customization**:
  - **Theming**: Pick your own Background, Text, and Accent colors via the Config tab.
  - **Dynamic Elements**: Icon fill colors and status labels automatically track your selected accent color.
  - **Typography**: Choose from curated fonts (Space Mono, Inter, Roboto, Outfit) or load any Google Font.
- **Precision Timekeeping**:
  - **Clock**: High-precision display supporting both 24h and 12h (AM/PM) formats.
  - **Timer View**: Multi-column layout with visualization, progress bar, and handy presets.
  - **Alarm View**: Set specific times with quick-presets for daily routines.
- **Customizable Alarms**:
  - **Built-in Tones**: Beep, Chime, Digital, Gentle, and Urgent.
  - **Custom MP3 Support**: Upload your own MP3 files. Playback is managed to prevent overlapping and persists across sessions.
- **Premium Design**:
  - **Refined Styling**: Smaller, baseline-aligned AM/PM indicators for a cleaner look.
  - **Animations**: Subtle micro-animations, bounces for active alerts, and responsive button states.
  - **Frameless Interface**: Clean, minimalist design with custom minimize, maximize, and close controls.

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/youruser/timer-app.git
   cd timer-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Run the Application
```bash
npm start
```

### Development
```bash
npm run dev
```

### Build Distribution
```bash
npm run build
```
The production bundle will be generated in the `dist/` directory.

## Controls & Customization

- **Navigation**: Switch between **CLOCK**, **TIMER**, **ALARM**, and **CONFIG** views via the top navigation bar.
- **Setting Alarms/Timers**:
  - Use the inputs for manual entry.
  - Use the built-in preset intervals (3m, 5m, 10m...) or times (07:00, 12:00...).
- **Configuration**:
  - Change language, colors, time format, and fonts.
  - **IMPORTANT**: Click **SAVE** in the Config tab to persist your settings to `localStorage`.

## Tech Stack

- **Core**: [Electron](https://www.electronjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Logic**: Vanilla JavaScript & Web Audio API
- **Typography**: [Space Mono](https://fonts.google.com/specimen/Space+Mono)

## Author

**Germán Arroyo** - [arroyo@ugr.es](mailto:arroyo@ugr.es)


## License

This project is licensed under the MIT License.

## Appendix: Cross-Platform Build Instructions

You can generate distributable binaries for different platforms directly from your Linux environment.

### Prerequisites

- **For Windows**: You need to fix `wine` installed to build Windows executables on Linux.
  ```bash
  sudo apt install wine
  ```

### Build Commands

Run the following commands to generate specific distributions. The output files will be placed in the `dist/` directory.

**1. Linux (AppImage)**
```bash
npm run dist -- --linux
```

**2. Windows (NSIS Installer)**
Requires Wine. Generates an `.exe` installer.
```bash
npm run dist -- --win
```

**3. macOS (DMG/Zip)**
*Note: Binaries built on Linux will not be signed or notarized.*
```bash
npm run dist -- --mac
```

**4. Build All Platforms**
```bash
npm run dist -- -mwl
```
