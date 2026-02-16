import { MainLayout } from "./components/Layout/MainLayout";
import { ChatContainer } from "./components/Chat/ChatContainer";
import { useChat } from "./hooks/useChat";

function App() {
  const { messages, isLoading, sendMessage, rateMessage, editMessage } = useChat();

  return (
    <MainLayout>
      <ChatContainer
        messages={messages}
        isLoading={isLoading}
        onSend={sendMessage}
        onRate={rateMessage}
        onEdit={editMessage}
      />
    </MainLayout>
  );
}

export default App;
