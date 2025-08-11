import React from 'react';

export default function ProductRow({ product }) {
  let ownerClass;

  if (product.user.sex === 'm') {
    ownerClass = 'has-text-link';
  } else {
    ownerClass = 'has-text-danger';
  }

  return (
    <tr>
      <td className="has-text-weight-bold">{product.id}</td>
      <td>{product.name}</td>
      <td>
        {product.category.icon} - {product.category.title}
      </td>
      <td className={ownerClass}>{product.user.name}</td>
    </tr>
  );
}
