import { ThemeProvider } from "./context/ThemeContext";
import { ISSProvider } from "./context/ISSContext";
import { NewsProvider } from "./context/NewsContext";
import { ChatProvider } from "./context/ChatContext";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <ThemeProvider>
      <ISSProvider>
        <NewsProvider>
          <ChatProvider>
            <Dashboard />
          </ChatProvider>
        </NewsProvider>
      </ISSProvider>
    </ThemeProvider>
  );
}

export default App;
