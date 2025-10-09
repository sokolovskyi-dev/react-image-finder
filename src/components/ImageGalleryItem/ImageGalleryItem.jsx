import React from 'react';

const ImageGalleryItem = ({ previewURL }) => {
  return (
    <ImageGalleryItem>
      <img src={previewURL} alt="dog" />
    </ImageGalleryItem>
  );
};

export default ImageGalleryItem;
