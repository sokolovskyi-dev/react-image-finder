import { Component } from 'react';
import SearchBar from 'components/Searchbar/SearchBar';
import { ToastContainer } from 'react-toastify';
import ImageGallery from 'components/ImageGallery/ImageGallery';
import Button from 'components/Button/Button';
import BackToTopButton from 'components/BackToTopButton/BackToTopButton';

class App extends Component {
  state = {
    search: '',
    page: 1,
    images: [],
    showBackToTop: false,
    isModalOpened: false,
  };

  componentDidMount = () => {
    window.addEventListener('scroll', this.handleScroll);
  };

  componentWillUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }

  handleScroll = () => {
    console.log(window.scrollY);

    if (window.scrollY >= 300) {
      this.setState({ showBackToTop: true });
    } else {
      this.setState({ showBackToTop: false });
    }
  };

  hideToTopButton = () => {
    this.setState({ showBackToTop: false });
  };
  showToTopButton = () => {};

  scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  onSubmit = ({ search }) => {
    this.setState({ search, page: 1, images: [] });
  };

  handleImagesUpdate = newImages => {
    this.setState({ images: newImages });
  };

  onLoadMore = () => {
    console.log('load more click');
    this.setState(prevState => ({
      page: prevState.page + 1,
    }));
  };

  modalOpened = () => {
    this.setState({ isModalOpened: true });
  };

  modalClosed = () => {
    this.setState({ isModalOpened: false });
  };

  render() {
    const { search, page, images } = this.state;
    return (
      <>
        <ToastContainer />
        <SearchBar onSubmit={this.onSubmit} />
        <ImageGallery
          search={search}
          page={page}
          onImagesUpdate={this.handleImagesUpdate}
          modalOpened={this.modalOpened}
          modalClosed={this.modalClosed}
        />
        {images.length > 0 && <Button onClick={this.onLoadMore} />}

        {this.state.showBackToTop && !this.state.isModalOpened && (
          <BackToTopButton onClick={this.scrollToTop} />
        )}
      </>
    );
  }
}

export default App;
