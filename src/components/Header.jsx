import React, { useState } from "react";
import Logo from "../logo.svg";
import DarkModeLogo from "../Darkmode Logo.svg";
import LightModeIcon from "../icon-sun.svg";
import DarkModeIcon from "../icon-moon.svg";

export default function Header() {
  const [websiteMode, setWebsiteMode] = useState(true);

  const setDarkMode = () => {
    document.querySelector("body").setAttribute("data-theme", "dark");
  };
  const setLightMode = () => {
    document.querySelector("body").setAttribute("data-theme", "light");
  };

  const darkModeClick = () => {
    setDarkMode();
    setWebsiteMode(false);
  };

  const lightModeClick = () => {
    setLightMode();
    setWebsiteMode(true);
  };

  return (
    <header className="main-header-container">
      {websiteMode && <img src={Logo} alt="" className="main-logo" />}
      {!websiteMode && <img src={DarkModeLogo} alt="" className="main-logo" />}
      {!websiteMode && (
        <img
          src={LightModeIcon}
          alt=""
          onClick={lightModeClick}
          className="website-light-mode-icon"
        />
      )}
      {websiteMode && (
        <img
          src={DarkModeIcon}
          alt=""
          onClick={darkModeClick}
          className="website-dark-mode-icon"
        />
      )}
    </header>
  );
}
