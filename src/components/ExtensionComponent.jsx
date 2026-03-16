export default function ExtensionComponent(props) {
  const { removeExtension, logo, name, description, activeStatus, onToggle } =
    props;

  return (
    <div className="main-extension-component">
      <div className="extension-component-top-content">
        <img src={logo} alt={`logo for ${name}`} className="size-15" />
        <div className="extension-intro">
          <h2 className="text-2">{name}</h2>
          <p className="text-5">{description}</p>
        </div>
      </div>
      <div className="extension-component-bottom-content">
        <button onClick={removeExtension} className="btn-2">
          Remove
        </button>
        <input
          type="checkbox"
          id="checkbox"
          className="switch-checkbox"
          checked={activeStatus}
          onClick={onToggle}
        />
        <label
          htmlFor={`switch-new`}
          checked={activeStatus}
          onClick={onToggle}
          className="switch-label"
        >
          <span className={`switch-button`}></span>
        </label>
      </div>
    </div>
  );
}
