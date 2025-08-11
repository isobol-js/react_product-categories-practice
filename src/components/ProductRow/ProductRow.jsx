import React from 'react';

export default function ProductRow({ product }) {
  let ownerClass;

  if (product.user.sex === 'm') {
    ownerClass = 'has-text-link';
  } else {
    ownerClass = 'has-text-danger';
  }

  return (
    <tr data-cy="Product">
      <td className="has-text-weight-bold" data-cy="ProductId">
        {product.id}
      </td>
      <td data-cy="ProductName">{product.name}</td>
      <td data-cy="ProductCategory">
        {product.category.icon} - {product.category.title}
      </td>
      <td className={ownerClass} data-cy="ProductUser">
        {product.user.name}
      </td>
    </tr>
  );
}
