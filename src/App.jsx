import React, { useState } from 'react';
import './App.scss';

import usersFromServer from './api/users';
import categoriesFromServer from './api/categories';
import productsFromServer from './api/products';

import Filters from './components/Filters/Filters';
import ProductRow from './components/ProductRow/ProductRow';

export const App = () => {
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);

  const products = productsFromServer.map(product => {
    const category = categoriesFromServer.find(
      cat => cat.id === product.categoryId,
    );

    const user = usersFromServer.find(u => u.id === category.ownerId);

    return { ...product, category, user };
  });

  const visibleProducts = products.filter(prod => {
    const matchUser = selectedUserId ? prod.user.id === selectedUserId : true;
    const matchSearch = prod.name
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchCategory =
      selectedCategories.length > 0
        ? selectedCategories.includes(prod.category.id)
        : true;

    return matchUser && matchSearch && matchCategory;
  });

  function resetFilters() {
    setSelectedUserId(null);
    setSearchText('');
    setSelectedCategories([]);
  }

  return (
    <div className="section" data-cy="AppRoot">
      <div className="container">
        <h1 className="title" data-cy="PageTitle">Product Categories</h1>

        <div className="block">
          <Filters
            users={usersFromServer}
            categories={categoriesFromServer}
            selectedUserId={selectedUserId}
            setSelectedUserId={setSelectedUserId}
            searchText={searchText}
            setSearchText={setSearchText}
            selectedCategories={selectedCategories}
            setSelectedCategories={setSelectedCategories}
            resetFilters={resetFilters}
          />
        </div>

        <div className="box table-container">
          {visibleProducts.length === 0 ? (
            <p data-cy="NoMatchingMessage">No products matching selected criteria</p>
          ) : (
            <table
              data-cy="ProductTable"
              className="table is-striped is-narrow is-fullwidth"
            >
              <thead>
                <tr>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      ID
                      <a href="#/" data-cy="SortById">
                        <span className="icon">
                          <i className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Product
                      <a href="#/" data-cy="SortByProduct">
                        <span className="icon">
                          <i className="fas fa-sort-down" />
                        </span>
                      </a>
                    </span>
                  </th>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      Category
                      <a href="#/" data-cy="SortByCategory">
                        <span className="icon">
                          <i className="fas fa-sort-up" />
                        </span>
                      </a>
                    </span>
                  </th>
                  <th>
                    <span className="is-flex is-flex-wrap-nowrap">
                      User
                      <a href="#/" data-cy="SortByUser">
                        <span className="icon">
                          <i className="fas fa-sort" />
                        </span>
                      </a>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibleProducts.map(product => (
                  <ProductRow key={product.id} product={product} />
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
