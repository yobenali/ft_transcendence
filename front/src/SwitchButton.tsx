import React, { useState, useEffect } from 'react';
import './Settings.css';

interface SwitchButtonProps {
  onToggle: (isToggled: boolean) => void;
  enabled?: boolean; // Make the enabled prop optional
}

function SwitchButton({ onToggle, enabled = false }: SwitchButtonProps) {
  const [isToggled, setIsToggled] = useState(enabled);

  useEffect(() => {
    setIsToggled(enabled); // Update the toggle state when the enabled prop changes
  }, [enabled]);

  const handleToggle = () => {
    const newToggledState = !isToggled;
    setIsToggled(newToggledState);
    onToggle(newToggledState);
  };

  return (
    <label className="switch">
      <input type="checkbox" checked={isToggled} onChange={handleToggle} />
      <span className="slider round"></span>
    </label>
  );
}

export default SwitchButton;
