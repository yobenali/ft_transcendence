import React, { useState } from 'react';
import './CustomizationModal.css'; // Import CSS file for styling

interface CustomizationModalProps {
  onClose: () => void; // Function to close the modal
}

const CustomizationModal: React.FC<CustomizationModalProps> = ({ onClose }) => {
  const [selectedBackground, setSelectedBackground] = useState<string>(''); // State to track selected background
  const [selectedBallColor, setSelectedBallColor] = useState<string>(''); // State to track selected ball color
  const [selectedPaddleColor, setSelectedPaddleColor] = useState<string>(''); // State to track selected paddle color

  const handleBackgroundChange = (background: string) => {
    setSelectedBackground(background);
  };

  const handleBallColorChange = (color: string) => {
    setSelectedBallColor(color);
  };

  const handlePaddleColorChange = (color: string) => {
    setSelectedPaddleColor(color);
  };

  const handleSave = () => {
    // Implement save logic here
    onClose(); // Close the modal after saving
  };

  return (
    <div className="customization-modal">
      <div className="background-section">
        <h3>Select Background:</h3>
        {/* Render background options here */}
      </div>
      <div className="ball-section">
        <h3>Select Ball Design:</h3>
        {/* Render ball design options here */}
        <h3>Select Ball Color:</h3>
        {/* Render ball color options here */}
      </div>
      <div className="paddle-section">
        <h3>Select Paddle Design:</h3>
        {/* Render paddle design options here */}
        <h3>Select Paddle Color:</h3>
        {/* Render paddle color options here */}
      </div>
      <div className="buttons-section">
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default CustomizationModal;
