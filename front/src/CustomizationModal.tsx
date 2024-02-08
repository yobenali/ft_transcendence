import React, { useState } from 'react';
import './CustomizationModal.css'; // Import CSS file for styling

interface CustomizationModalProps {
  onClose: () => void; // Function to close the modal
}

const CustomizationModal: React.FC<CustomizationModalProps> = ({ onClose }) => {
  const [selectedBallColor, setSelectedBallColor] = useState<string>('');
  const [selectedPaddleColor, setSelectedPaddleColor] = useState<string>('');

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
      <div className="ball-section">
        <h3>Select Ball Color:</h3>
        <div className="color-options">
          <div
            className="ball"
            style={{ backgroundColor: selectedBallColor }}
          ></div>
          <label>
            <input
              type="radio"
              name="ballColor"
              value="yellow"
              checked={selectedBallColor === 'yellow'}
              onChange={() => handleBallColorChange('yellow')}
            />
            Yellow
          </label>
          <label>
            <input
              type="radio"
              name="ballColor"
              value="green"
              checked={selectedBallColor === 'green'}
              onChange={() => handleBallColorChange('green')}
            />
            Green
          </label>
          <label>
            <input
              type="radio"
              name="ballColor"
              value="purple"
              checked={selectedBallColor === 'purple'}
              onChange={() => handleBallColorChange('purple')}
            />
            Purple
          </label>
        </div>
      </div>
      <div className="paddle-section">
        <h3>Select Paddle Color:</h3>
        <div className="color-options">
          <div
            className="paddle"
            style={{ backgroundColor: selectedPaddleColor }}
          ></div>
          <label>
            <input
              type="radio"
              name="paddleColor"
              value="yellow"
              checked={selectedPaddleColor === 'yellow'}
              onChange={() => handlePaddleColorChange('yellow')}
            />
            Yellow
          </label>
          <label>
            <input
              type="radio"
              name="paddleColor"
              value="green"
              checked={selectedPaddleColor === 'green'}
              onChange={() => handlePaddleColorChange('green')}
            />
            Green
          </label>
          <label>
            <input
              type="radio"
              name="paddleColor"
              value="purple"
              checked={selectedPaddleColor === 'purple'}
              onChange={() => handlePaddleColorChange('purple')}
            />
            Purple
          </label>
        </div>
      </div>
      <div className="buttons-section">
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default CustomizationModal;

