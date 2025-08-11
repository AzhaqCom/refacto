import React from 'react';

const CharacterPortrait = ({ portrait, onPortraitChange }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPortraitChange(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="character-portrait">
      <div className="portrait-container">
        {portrait ? (
          <img src={portrait} alt="Character Portrait" />
        ) : (
          <div className="portrait-placeholder">
            No Portrait Selected
          </div>
        )}
      </div>
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="portrait-input"
      />
    </div>
  );
};

export default CharacterPortrait;