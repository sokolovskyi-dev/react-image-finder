import React from 'react';
import { FcCollapse } from 'react-icons/fc';
import { ToTopButton } from './BackToTopButton.styled';

const BackToTopButton = ({ onClick }) => {
  return (
    <ToTopButton type="button" onClick={onClick}>
      <FcCollapse style={{ width: '100%' }} />
    </ToTopButton>
  );
};

export default BackToTopButton;
