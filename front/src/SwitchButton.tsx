import React, { useState } from 'react';
import './Settings.css';

function SwitchButton({ onToggle }) {
  const [isToggled, setIsToggled] = useState(false);

  const handleToggle = () => {
    const newToggledState = !isToggled; // Calculate the new toggled state
    setIsToggled(newToggledState); // Update the state
    onToggle(newToggledState); // Call the onToggle callback with the new state
  };

  return (
    <label className="switch">
      <input type="checkbox" checked={isToggled} onChange={handleToggle} />
      <span className="slider round"></span>
    </label>
  );
}

export default SwitchButton;
