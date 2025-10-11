import ImageGalleryItem from 'components/ImageGalleryItem/ImageGalleryItem';
import { getImage } from 'components/services/api';
import { Component } from 'react';
import { Gallery } from './ImageGallery.styled';
import { toast } from 'react-toastify';
import { FallingLines } from 'react-loader-spinner';

import ModalWindow from 'components/Modal/Modal';

// export const Spinner = styled(FallingLines)`
//   margin: 0 auto;
// `;

class ImageGallery extends Component {
  state = {
    images: [],
    isLoading: false,
    isShowModal: false,
    selectedImage: null,
  };

  // toggleLoadingStatus = () => {
  //   this.setState(prevState => ({ isLoading: !prevState.isLoading }));
  // };

  async componentDidUpdate(prevProps, prevState) {
    if (
      prevProps.search !== this.props.search ||
      prevProps.page !== this.props.page
    ) {
      this.setState({ isLoading: true });

      try {
        const { search, page } = this.props;
        const response = await getImage(search, page);
        const newImages = response.hits;
        console.log('🚀 ~ newImages:', newImages);

        if (newImages.length) {
          const imagesToUpdate =
            this.props.page === 1
              ? newImages
              : [...this.state.images, ...newImages];

          // console.log(this.state.images);
          // console.log(newImages);

          this.setState({ images: imagesToUpdate });
          this.props.onImagesUpdate(imagesToUpdate);
        }
      } catch (error) {
        console.error('Ошибка при загрузке изображений:', error);
        toast.error(error.message);
      } finally {
        this.setState({ isLoading: false });
      }
    }
  }

  showModal = largeImg => {
    this.setState({ isShowModal: true, selectedImage: largeImg });
    console.log('show');
  };

  closeModal = e => {
    if (e.currentTarget === e.target || e.code === 'Escape') {
      this.setState({ isShowModal: false, selectedImage: null });
    }
  };

  render() {
    const { images, isLoading, isShowModal, selectedImage } = this.state;
    return (
      <>
        <Gallery className={`container ${isLoading ? 'loading' : ''}`}>
          {images.map(({ webformatURL, id, largeImageURL }) => (
            <ImageGalleryItem
              key={id}
              previewURL={webformatURL}
              largeImg={largeImageURL}
              showModal={this.showModal}
            />
          ))}
        </Gallery>

        <div className="spinner">
          <FallingLines
            color="#007aff"
            width="250"
            visible={isLoading}
            ariaLabel="falling-circles-loading"
          />
        </div>

        {isShowModal && (
          <ModalWindow
            largeImg={selectedImage}
            onClose={this.closeModal}
            modalOpened={this.props.modalOpened}
            modalClosed={this.props.modalClosed}
          />
        )}
      </>
    );
  }
}

export default ImageGallery;
