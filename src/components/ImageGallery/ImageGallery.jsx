import ImageGalleryItem from 'components/ImageGalleryItem/ImageGalleryItem';
import { getImage } from 'components/services/api';
import { Component } from 'react';
import { Gallery } from './ImageGallery.styled';
import { toast } from 'react-toastify';

class ImageGallery extends Component {
  state = { images: [] };

  async componentDidUpdate(prevProps, prevState) {
    if (
      prevProps.search !== this.props.search ||
      prevProps.page !== this.props.page
    ) {
      try {
        const { search, page } = this.props;
        const response = await getImage(search, page);
        const newImages = response.hits;
        console.log('🚀 ~ newImages:', newImages);

        if (newImages.length) {
          this.setState({ images: newImages });
        }
      } catch (error) {
        console.error('Ошибка при загрузке изображений:', error);
        toast.error(error.message);
      }
    }
  }
  render() {
    const { images } = this.state;
    return (
      <Gallery className="container">
        {images.map(({ previewURL, id }) => (
          <ImageGalleryItem key={id} previewURL={previewURL} />
        ))}
      </Gallery>
    );
  }
}

export default ImageGallery;
