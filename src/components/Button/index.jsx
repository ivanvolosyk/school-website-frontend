import React from 'react';

export const Button = ({
  width,
  height,
  text,
  onClick,
  type,
  style: customStyle,
  className,
}) => {
  const baseStyle = {
    fontSize: '16px',
    fontWeight: '600',
    padding: '12px 30px',
    borderRadius: '20px',
    width: width || 'auto',
    height: height || 'auto',
  };

  const typeButton = {
    outlined: {
      background: 'transparent',
      border: '1px solid #313638',
      color: '#000',
    },
    fill: {
      background: '#0683d7',
      border: 'none',
      color: '#fff',
    },
  };

  const style = {
    ...baseStyle,
    ...(typeButton[type] || typeButton.fill),
    ...customStyle,
  };

  return (
    <button style={style} onClick={onClick} className={className}>
      {text}
    </button>
  );
};
