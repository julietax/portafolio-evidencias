import React from 'react';
import { Link } from 'react-router-dom';

function BackLink() {
  return (
    <Link to="/" className="back-link">← Volver al inicio</Link>
  );
}

export default BackLink;
