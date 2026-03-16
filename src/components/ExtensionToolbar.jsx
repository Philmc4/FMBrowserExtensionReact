import React from "react";
import "../index.css";

export default function ExtensionToolbar(props) {
  const { selectedTab, setSelectedTab } = props;
  const tabs = ["All", "Active", "Inactive"];
  return (
    <div className="toolbar-main-container">
      <h1 className="text-1">Extensions List</h1>
      <div className="toolbar-buttons-container">
        {tabs.map((tab, tabIndex) => (
          <button
            onClick={() => setSelectedTab(tab)}
            key={tabIndex}
            className={selectedTab === tab ? "btn-1 btn-1-active" : "btn-1"}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
