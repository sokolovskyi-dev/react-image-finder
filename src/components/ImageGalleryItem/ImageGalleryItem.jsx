import React from 'react';

const ImageGalleryItem = ({ previewURL }) => {
  return (
    <li>
      <img src={previewURL} />
    </li>
  );
};

export default ImageGalleryItem;
