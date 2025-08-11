import React from 'react';

export default function Filters({
  users,
  categories,
  selectedUserId,
  setSelectedUserId,
  searchText,
  setSearchText,
  selectedCategories,
  setSelectedCategories,
  resetFilters,
}) {
  function toggleCategory(id) {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter(catId => catId !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  }

  return (
    <nav className="panel" data-cy="FiltersPanel">
      <p className="panel-heading" data-cy="FiltersHeading">
        Filters
      </p>

      <p className="panel-tabs has-text-weight-bold">
        <a
          href="#/"
          data-cy="FilterAllUsers"
          className={selectedUserId === null ? 'is-active' : ''}
          onClick={e => {
            e.preventDefault();
            setSelectedUserId(null);
          }}
        >
          All
        </a>
        {users.map(user => (
          <a
            href="#/"
            key={user.id}
            data-cy="FilterUser"
            data-user-id={user.id}
            className={selectedUserId === user.id ? 'is-active' : ''}
            onClick={e => {
              e.preventDefault();
              setSelectedUserId(user.id);
            }}
          >
            {user.name}
          </a>
        ))}
      </p>

      <div className="panel-block">
        <p className="control has-icons-left has-icons-right">
          <input
            data-cy="SearchField"
            type="text"
            className="input"
            placeholder="Search"
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
          />
          <span className="icon is-left">
            <i className="fas fa-search" />
          </span>
          {searchText && (
            <span className="icon is-right">
              <button
                data-cy="ClearButton"
                type="button"
                className="delete"
                onClick={() => setSearchText('')}
              />
            </span>
          )}
        </p>
      </div>

      <div className="panel-block is-flex-wrap-wrap" data-cy="CategoryFilters">
        <a
          href="#/"
          data-cy="AllCategories"
          className={`button is-success mr-6 ${selectedCategories.length === 0 ? 'is-outlined' : ''}`}
          onClick={e => {
            e.preventDefault();
            setSelectedCategories([]);
          }}
        >
          All
        </a>
        {categories.map(cat => (
          <a
            href="#/"
            key={cat.id}
            data-cy="Category"
            data-category-id={cat.id}
            className={`button mr-2 my-1 ${selectedCategories.includes(cat.id) ? 'is-info' : ''}`}
            onClick={e => {
              e.preventDefault();
              toggleCategory(cat.id);
            }}
          >
            {cat.title}
          </a>
        ))}
      </div>

      <div className="panel-block">
        <a
          href="#/"
          data-cy="ResetAllButton"
          className="button is-link is-outlined is-fullwidth"
          onClick={e => {
            e.preventDefault();
            resetFilters();
          }}
        >
          Reset all filters
        </a>
      </div>
    </nav>
  );
}
