export const spacing = {
  '4xs': '3px',
  '3xs': '5px',
  '2xs': '8px',
  xs: '10px',
  sm: '15px',
  md: '20px',
  lg: '30px',
  xl: '40px',
  '2xl': '60px',
  '3xl': '80px',
  '4xl': '120px',
} as const;

export const layout = {
  maxWidth: '1200px',
  contentWidth: '1170px',
  gutter: '15px',
  margin: '15px',
  columns: 12,
} as const;

export const componentSizing = {
  buttonHeight: { sm: '30px', md: '40px', lg: '50px' },
  inputHeight: '40px',
  inputPaddingX: '12px',
  icon: { sm: '16px', md: '20px', lg: '24px' },
  avatar: { sm: '32px', md: '40px', lg: '48px' },
  touchTarget: '44px',
  modalMaxWidth: '480px',
} as const;
