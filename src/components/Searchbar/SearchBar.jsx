import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { CiSearch } from 'react-icons/ci';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import styled from 'styled-components';
import * as yup from 'yup';
import { Header, SearchButton } from './SearchBar.styled';

export const Input = styled(Field)`
  border: none;
  background-color: #f9f9f9;
  height: 40px;
  outline: none;
  width: 280px;
  /* outline: 1px solid red; */
`;
export const SearchForm = styled(Form)`
  display: flex;
  align-items: start;
`;

let schema = yup.object().shape({ search: yup.string().required() });

const SearchBar = () => {
  const handleSubmit = (values, actions) => {
    console.log(values);
    console.log(actions.setErrors());
    actions.resetForm();
  };

  const notify = message => toast.error(message);

  return (
    <Header>
      <Formik
        initialValues={{
          search: '',
        }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <SearchForm>
            <SearchButton type="submit">
              <CiSearch />
            </SearchButton>
            <Input type="text" name="search" placeholder="Search..." />

            <ToastContainer />
            {/* <ErrorMessage name="search" render={msg => <div>{msg}</div>} /> */}
            {/* <ErrorMessage name="search" /> */}
            {errors.search && touched.search ? (
              <div>{errors.search}</div>
            ) : null}
          </SearchForm>
        )}
      </Formik>
    </Header>
  );
};

export default SearchBar;
