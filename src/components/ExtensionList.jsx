import React, { useState } from "react";
import ExtensionData from "../data.json";
import ExtensionComponent from "./ExtensionComponent";

export default function ExtensionList(props) {
  const [extensions, setExtensions] = useState(ExtensionData);
  const { selectedTab } = props;

  const removeExtension = (name) => {
    setExtensions((prev) => prev.filter((ext) => ext.name !== name));
  };

  const toggleSwitch = (name) => {
    setExtensions((prevExtensions) =>
      prevExtensions.map((ext) =>
        ext.name === name ? { ...ext, isActive: !ext.isActive } : ext,
      ),
    );
  };

  const filteredExtensions =
    selectedTab === "All"
      ? extensions
      : selectedTab === "Active"
        ? extensions.filter((item) => item.isActive)
        : extensions.filter((item) => !item.isActive);

  return (
    <div className="extension-list-grid">
      {filteredExtensions.map((item) => (
        <ExtensionComponent
          key={item.name}
          name={item.name}
          logo={item.logo}
          description={item.description}
          activeStatus={item.isActive}
          removeExtension={() => removeExtension(item.name)}
          extensions={extensions}
          setExtensions={setExtensions}
          onToggle={() => toggleSwitch(item.name)}
        />
      ))}
    </div>
  );
}

// function ExtensionComponent({
//   name,
//   logo,
//   description,
//   activeStatus,
//   removeExtension,
// }) {
//   return (
//     <div className="main-extension-component">
//       <div className="extension-component-top-content">
//         <img src={logo} alt={`logo for ${name}`} className="size-15" />
//         <div className="extension-intro">
//           <h2 className="text-2 text-my-neutral-900">{name}</h2>
//           <p className="text-5 text-my-neutral-600">{description}</p>
//         </div>
//       </div>
//       <div className="extension-component-bottom-content">
//         <button onClick={removeExtension} className="btn-2">
//           {activeStatus ? "Remove" : "Activate"}
//         </button>
//         <input type="checkbox" id="checkbox" className="switch-checkbox" />
//         <label htmlFor={`switch-new`} className="switch-label">
//           <span className={`switch-button`}></span>
//         </label>
//       </div>
//     </div>
//   );
// }
