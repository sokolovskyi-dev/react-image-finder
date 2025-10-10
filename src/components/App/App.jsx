import { Component } from 'react';
import SearchBar from 'components/Searchbar/SearchBar';
import { ToastContainer } from 'react-toastify';
import ImageGallery from 'components/ImageGallery/ImageGallery';
import Button from 'components/Button/Button';

class App extends Component {
  state = { search: '', page: 1, images: [] };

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
        />
        {images.length > 0 && <Button onClick={this.onLoadMore} />}
      </>
    );
  }
}

export default App;
