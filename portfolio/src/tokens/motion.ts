export const motion = {
  easing: {
    enter: 'cubic-bezier(0,.9,.1,1)',
    exit: 'linear',
    move: 'linear',
    micro: 'cubic-bezier(0,.9,.1,1)',
  },
  duration: {
    micro: '40ms',
    base: '60ms',
    medium: '100ms',
    large: '150ms',
    pressExit: '24ms',
    dropdownExit: '36ms',
    modalExit: '60ms',
    toastExit: '30ms',
  },
  stagger: '20ms',
} as const;
