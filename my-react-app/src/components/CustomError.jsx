import React from 'react';
export default function CustomError({ touched, message }) {
  if (touched && message) {
    return (
      <div style={{ color: '#ef233c', fontSize: '14px', marginTop: '4px', fontWeight: 'bold' }}>
        {message}
      </div>
    );
  }
  return null;
}