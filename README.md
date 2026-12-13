# Chat App

A simple, friendly mobile chat app built with React Native, Expo, and TypeScript. Users sign up or log in, then chat with an AI assistant in a clean message view.

## Features

- Sign up and log in with email and password
- Input validation with clear error messages
- Chat screen with a scrolling message list, user messages on the right and AI replies on the left
- "AI is typing…" indicator while a reply is pending
- Log out from the chat header
- Works on iOS, Android, and web through Expo

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version)
- npm (installed with Node.js)
- [Expo Go](https://expo.dev/go) on your phone, or an iOS Simulator (macOS) or Android Emulator
- Git (optional, for cloning)

## Getting started

Clone the repository and install dependencies:

```bash
git clone https://github.com/<your-username>/chat-app.git
cd chat-app
npm install
```

Start the development server:

```bash
npx expo start
```

Then open the app:

- **Phone:** Scan the QR code with the Camera app (iOS) or the Expo Go app (Android). Your phone and computer must be on the same Wi-Fi network.
- **iOS Simulator:** Press `i` in the terminal.
- **Android Emulator:** Press `a` in the terminal.
- **Web browser:** Press `w` in the terminal.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Starts the Expo development server |
| `npm run android` | Starts the server and opens the Android emulator |
| `npm run ios` | Starts the server and opens the iOS simulator (macOS only) |
| `npm run web` | Starts the server and opens the web version |

## Project structure

```
chat-app/
├── App.tsx                       # Entry point: providers and screen switching
├── src/
│   ├── context/
│   │   └── AuthContext.tsx       # Sign up, log in, log out, current user
│   ├── screens/
│   │   ├── AuthScreen.tsx        # Sign-up and log-in form
│   │   └── ChatScreen.tsx        # Message list, text input, and Send button
│   ├── services/
│   │   └── aiService.ts          # Returns the AI's reply (simulated for now)
│   ├── theme.ts                  # Colors, spacing, and corner radii
│   └── types.ts                  # Shared TypeScript types
├── app.json                      # Expo configuration
├── package.json                  # Dependencies and scripts
└── README.md
```

## How it works

1. **App start:** `App.tsx` wraps the app in `SafeAreaProvider` and `AuthProvider`. If no user is signed in, it shows `AuthScreen`. Otherwise it shows `ChatScreen`.
2. **Sign up / log in:** `AuthScreen` checks that the email looks valid and the password has at least 6 characters. It then calls `signUp` or `logIn` from `AuthContext`. On success, the context stores the user's email, and the app switches to the chat.
3. **Chat:** When the user sends a message, it appears in the list right away. `ChatScreen` then calls `getAiReply` and shows the reply when it arrives. If the call fails, an error message appears in the chat instead.
4. **Log out:** The header's Log out button clears the user from the context, which returns the app to the auth screen.

## Configuration

### Connecting a real AI model

`src/services/aiService.ts` currently returns simulated replies. To use a real model, send messages to your own backend, which holds the API key and calls the AI provider.

```ts
export async function getAiReply(userMessage: string): Promise<string> {
  const response = await fetch('https://your-backend.example.com/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: userMessage }),
  });
  if (!response.ok) throw new Error(`Chat request failed: ${response.status}`);
  const data = await response.json();
  return data.reply;
}
```

> **Never put an AI provider API key in the app.** Anyone can extract keys from a shipped app. Keep keys on a server you control.

### Replacing the auth storage

Accounts in `AuthContext.tsx` are stored in memory, so they reset when the app restarts. For real accounts, connect a hosted auth service such as [Firebase Authentication](https://firebase.google.com/docs/auth) or [Supabase Auth](https://supabase.com/docs/guides/auth), and keep the same `signUp`, `logIn`, and `logOut` functions so the screens don't need to change.

### Changing the look

Colors, spacing, and corner radii live in `src/theme.ts`. Edit the values there to restyle the app.

## Troubleshooting

- **QR code doesn't connect:** Make sure your phone and computer are on the same Wi-Fi network. Some corporate and public networks block the connection; try a phone hotspot.
- **Expo Go says the project needs a different version:** Run `npx expo install --fix` to align package versions, or update Expo Go from your app store.
- **Strange errors after changing files:** Clear the Metro cache with `npx expo start -c`.
- **Keyboard covers the input on Android:** Make sure the app isn't running with a custom keyboard layout setting that overrides resizing, and restart the dev server after changes to `app.json`.
- **Module not found after cloning:** Run `npm install` again. The `node_modules` folder isn't stored in Git.

## Roadmap

- [ ] Connect a real AI backend
- [ ] Persistent accounts with a hosted auth service
- [ ] Save chat history between sessions
- [ ] Streaming replies that appear word by word
- [ ] Dark mode

## License

Not yet specified. Add a license file if you plan to share or accept contributions.
