---
title: 'Getting Started: Connect the OpenCode Mobile Companion to Your Machine'
sidebar_position: 2
sidebar_label: Getting Started
description: Step-by-step setup for WhatCode, the OpenCode mobile companion. Run the daemon, scan the QR code with your phone and monitor OpenCode sessions in minutes.
keywords: [opencode mobile companion setup, opencode mobile setup, connect opencode to phone, opencode remote access]
---

# Getting Started

This guide walks you through connecting the WhatCode mobile companion to your machine in a few minutes.

## Requirements

- [OpenCode](https://opencode.ai) installed
- Node.js 22.12 or newer available on your PATH
- A computer running macOS, Linux or Windows to run OpenCode and the daemon
- The WhatCode app installed on your iPhone. [Download on the App Store](https://apps.apple.com/us/app/whatcode/id6760623503)

## 1. Install OpenCode

Install OpenCode by following the instructions in the [OpenCode documentation](https://opencode.ai/docs).

## 2. Start the daemon

Run the following command in your terminal:

```bash
npx @whatcode-ai/whatcode start
```

The command starts the OpenCode server, or reuses it if it is already running. Keep this terminal open, closing it disconnects the app.

## 3. Pair the app

In another terminal, while the daemon is running, run:

```bash
npx @whatcode-ai/whatcode pair
```

It prints your server URL, your password and a pairing QR code. You can run it again at any time, for example to connect a second device.

## 4. Connect the app

Open the WhatCode app on your device. On first launch you'll be taken through a short setup flow:

1. Tap **Get Started** and step through the intro screens.
2. On the last step, tap **Scan QR** and point your camera at the QR code printed by `whatcode pair`.
3. The app connects to your machine automatically.

If your camera isn't available, tap **Continue without QR** and enter the URL and password printed by `whatcode pair`.

## 5. You're connected

You should now see your OpenCode projects listed in the app. Tap any project to open its sessions, send messages, and receive notifications when the agent finishes a task.

:::tip[Extra: Remote access with Tailscale]

To connect from outside your local network, start the daemon with the `--tailscale` flag:

```bash
npx @whatcode-ai/whatcode start --tailscale
```

The QR code printed by `whatcode pair` then includes your [Tailscale](https://tailscale.com) URL, so the app can reach your machine from anywhere. See the [Daemon](/daemon) page for more details.

:::

:::tip[Extra: Remote access without Tailscale]

If you don't use Tailscale, start the daemon with the `--tunnel` flag instead. It gives your machine a public HTTPS URL through [OpenTunnel](https://github.com/anomalyco/opentunnel), with nothing extra to install:

```bash
npx @whatcode-ai/whatcode start --tunnel
```

The URL is reachable from the internet and protected only by your daemon password, so keep the password private. `--tunnel` and `--tailscale` cannot be used together. See the [Daemon](/daemon#tunnel) page for more details.

:::
