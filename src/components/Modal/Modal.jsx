import React from 'react';
import { Modal, Overlay } from './Modal.styled';
import { Component } from 'react';
import { createPortal } from 'react-dom';

const modalRoot = document.getElementById('modal-root');

class ModalWindow extends Component {
  componentDidMount = () => {
    window.addEventListener('keydown', this.escapeKeyDown);
    document.body.style.overflow = 'hidden';

    this.props.modalOpened();
  };

  //WARNING! To be deprecated in React v17. Use componentDidUpdate instead.
  componentWillUnmount(nextProps, nextState) {
    window.removeEventListener('keydown', this.escapeKeyDown);
    document.body.style.overflow = '';
    this.props.modalClosed();
  }

  escapeKeyDown = e => {
    this.props.onClose(e);
  };

  render() {
    const { largeImg, onClose } = this.props;
    return createPortal(
      <Overlay onClick={onClose}>
        <Modal>
          <img src={largeImg} alt="dog" />
        </Modal>
      </Overlay>,
      modalRoot
    );
  }
}

export default ModalWindow;
