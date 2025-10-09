import { Component } from 'react';
import SearchBar from 'components/Searchbar/SearchBar';
import { ToastContainer } from 'react-toastify';
import ImageGallery from 'components/ImageGallery/ImageGallery';

class App extends Component {
  state = { search: '', page: 1 };
  onSubmit = search => {
    this.setState(search);
  };
  render() {
    const { search, page } = this.state;
    return (
      <>
        <ToastContainer />
        <SearchBar onSubmit={this.onSubmit} />
        <ImageGallery search={search} page={page} />
      </>
    );
  }
}

export default App;
