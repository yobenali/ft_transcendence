import React, { useState, useEffect } from 'react';
import './CustomizationModal.css'; // Import CSS file for styling

interface CustomizationModalProps {
  onClose: () => void; // Function to close the modal
}

const CustomizationModal: React.FC<CustomizationModalProps> = ({ onClose }) => {
  const [selectedBallColor, setSelectedBallColor] = useState<string>('');
  const [selectedPaddleColor, setSelectedPaddleColor] = useState<string>('');
  const [selectedBackground, setSelectedBackground] = useState<'space' | 'black' | null>(null); 

  useEffect(() => {
    // Read saved customization options from localStorage
    const savedOptionsJSON = localStorage.getItem('customizationOptions');
    if (savedOptionsJSON) {
      const savedOptions = JSON.parse(savedOptionsJSON);
      setSelectedBallColor(savedOptions.ballColor);
      setSelectedPaddleColor(savedOptions.paddleColor);
      setSelectedBackground(savedOptions.backgrounds);
    }
  }, []); // Empty dependency array to run this effect only once, when the component mounts

  const handleBallColorChange = (color: string) => {
    setSelectedBallColor(color);
  };

  const handlePaddleColorChange = (color: string) => {
    setSelectedPaddleColor(color);
  };

  const handleBackgroundChange = (background: 'space' | 'black') => {
    if (selectedBackground === background) {
      setSelectedBackground(null); 
    } else {
      setSelectedBackground(background); 
    }
  };

  const handleSave = () => {
    const customizationOptions = {
      ballColor: selectedBallColor,
      paddleColor: selectedPaddleColor,
      backgrounds: selectedBackground,
    };

    localStorage.setItem('customizationOptions', JSON.stringify(customizationOptions));
    onClose();
  };

  return (
    <div className="customization-modal">
      <div className="background-section">
        <h3>Select background canvas:</h3>
        <div
          className={`space-background ${selectedBackground === 'space' ? 'selected' : ''}`}
          onClick={() => handleBackgroundChange('space')}
        >Transparent</div>
        <div
          className={`black-background ${selectedBackground === 'black' ? 'selected' : ''}`}
          onClick={() => handleBackgroundChange('black')}
        >Black&White</div>
      </div>
      <div className='ball-paddle'>
        <div className="ball-section">
          <h3>Select Ball Color:</h3>
            <div
              className="ball"
              style={{ backgroundColor: selectedBallColor }}
            ></div>
          <div className="color-options">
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
    </div>
      <div className="buttons-section">
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
  </div>
  );
};

export default CustomizationModal;
