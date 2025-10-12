import styled from 'styled-components';

export const ToTopButton = styled.button`
  position: fixed;
  right: 40px;
  bottom: 40px;
  width: 60px;
  height: 60px;
  border-radius: 12px;
  cursor: pointer;

  background-color: #f2f2f7;
  color: #000000cc;
  border: none;
  border-radius: 12px;
  transition: background-color 0.2s ease, box-shadow 0.2s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: #e5e5ea;
  }

  &:active {
    background-color: #d1d1d6;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.15);
  }
`;
