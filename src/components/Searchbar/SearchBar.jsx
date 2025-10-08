import React from 'react';
import { CiSearch } from 'react-icons/ci';

const SearchBar = () => {
  return (
    <header>
      <form>
        <button type="submit">
          <CiSearch />
        </button>
        <input type="text" name="search" placeholder="Search..." />
      </form>
    </header>
  );
};

export default SearchBar;
