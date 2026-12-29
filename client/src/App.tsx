import { useState } from 'react';
import type { ChatBackend } from '@backend';
import AuthPage from '@pages/Auth/AuthPage';
import ChatPage from '@pages/Chat/ChatPage';

type Props = { backend: ChatBackend };

function App({ backend }: Props) {
  const [session, setSession] = useState(backend.getSavedSession);

  async function handleLogOut() {
    setSession(null);
    await backend.logOut();
  }

  if (!session) return <AuthPage backend={backend} onAuthenticated={setSession} />;

  return <ChatPage backend={backend} session={session} onLogOut={() => void handleLogOut()} />;
}

export default App;
