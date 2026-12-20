# Installation

## Download

The latest release is available on the [download page](/download/) and the [Releases page](https://github.com/sreegjl/timelines/releases). Download the installer for your platform and run it. On macOS, pick **Apple Silicon** for Macs with an M1 chip or later, or **Intel** for older Macs. On the Releases page these are the files ending in `macOS-arm64.dmg` and `macOS-x64.dmg`.

Timelines is currently in early alpha. Expect rough edges.

## Building from Source

**Prerequisites:** [Node.js LTS](https://nodejs.org/)

**1. Clone the repo**
```bash
git clone https://github.com/sreegjl/timelines.git
cd timelines
```

**2. Install dependencies**
```bash
npm install
```

**3. Build the installer**
```bash
npm run electron:build
```

The output installer will be in the `release/` folder.

## Running in Development Mode

```bash
npm run electron:dev
```

## Data Storage

Timelines are stored as `.timeline` JSON files and notes as `.md` files. On first launch, the app asks whether to use its default folder, inside your system app data folder, or one you choose. You can change it later in app settings, see [[Files]].
