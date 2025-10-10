import React from 'react';
import { Modal, Overlay } from './Modal.styled';
import { Component } from 'react';

// const ModalWindow = ({ largeImg, onClose }) => {
//   return (
//     <Overlay onClick={onClose}>
//       <Modal>
//         <img src={largeImg} alt="dog" />
//       </Modal>
//     </Overlay>
//   );
// };

class ModalWindow extends Component {
  componentDidMount = () => {
    window.addEventListener('keydown', this.escapeKeyDown);
  };

  //WARNING! To be deprecated in React v17. Use componentDidUpdate instead.
  componentWillUnmount(nextProps, nextState) {
    window.removeEventListener('keydown', this.escapeKeyDown);
  }

  escapeKeyDown = e => {
    this.props.onClose(e);
  };

  render() {
    const { largeImg, onClose } = this.props;
    return (
      <Overlay onClick={onClose}>
        <Modal>
          <img src={largeImg} alt="dog" />
        </Modal>
      </Overlay>
    );
  }
}

export default ModalWindow;
