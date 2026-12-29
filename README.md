# React Chat App

A small chat app with channels and members, built with React and [Stream](https://getstream.io/).

**[Try the live demo](https://mariowork.github.io/react-chat-app/)** (made-up people, kept in memory, no account needed)

![A channel called weekend hike with three messages](docs/screenshots/chat.webp)

## Features

- Sign up and log in. Passwords are hashed and never leave the server.
- Create channels and switch between them.
- Find people, add them to your channels and remove them.
- The channel list and the member count update live.

## Run it

Needs Node 26, Yarn 1 and a free Stream account.

```bash
git clone https://github.com/MarioWork/react-chat-app.git
cd react-chat-app/server
cp .env.example .env          # add your Stream key and secret
yarn && yarn dev
```

In a second terminal:

```bash
cd react-chat-app/client
cp .env.example .env.local    # add your Stream key
yarn && yarn dev
```

To try the demo without an account, run `yarn && yarn dev --mode demo` in `client`. The demo has its own simple message
box. The full app uses the one from Stream.

## Built with

React 19, TypeScript, styled-components, Vite, Stream Chat, Express and SQLite, tested with Vitest.

## License

[MIT](LICENSE)
