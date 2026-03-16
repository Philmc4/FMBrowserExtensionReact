import "./index.css";
import Header from "./components/Header";
import ExtensionToolbar from "./components/ExtensionToolbar";
import ExtensionList from "./components/ExtensionList";

import { useState } from "react";

function App() {
  const [selectedTab, setSelectedTab] = useState("All");

  return (
    <main>
      <Header />
      <div className="extension-toolbar-and-list-container">
        <ExtensionToolbar
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
        <ExtensionList selectedTab={selectedTab} />
      </div>
    </main>
  );
}

export default App;
