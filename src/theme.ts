/** Design tokens — Dot & Box World (candy Figma) */
export const colors = {
  skyTop: '#7ED7FF',
  skyMid: '#5BC8F5',
  skyBottom: '#A8E8FF',
  hill: '#6BCB3C',
  hillDark: '#4E9E2A',
  path: '#E8C48A',
  cloud: '#FFD6F0',
  cloudBlue: '#D6F0FF',

  purple: '#9B59F6',
  purpleDeep: '#7A3FE0',
  pink: '#FF5FA8',
  pinkDeep: '#E83E8C',
  blue: '#4DA3FF',
  blueDeep: '#2B7FE0',
  green: '#4CD964',
  greenDeep: '#2FB84A',
  orange: '#FF9F1A',
  orangeDeep: '#E67E00',
  yellow: '#FFE566',
  red: '#FF4D6D',
  cream: '#FFF8E8',
  creamDark: '#FFEFC8',
  panel: '#FFF6FB',
  white: '#FFFFFF',
  ink: '#2C1B4A',
  inkMuted: '#6B5B7A',

  player1: '#FF4D6D',
  player2: '#4DA3FF',

  logoPink: '#FF5FA8',
  logoPurple: '#9B59F6',
  logoBlue: '#4DA3FF',
  logoYellow: '#FFE566',

  inputPlaceholder: '#C9A0DC',
  toggleOn: '#FF5FA8',
  toggleOff: '#B8B0C8',

  // legacy aliases used elsewhere
  orangeTop: '#7ED7FF',
  orangeBottom: '#5BC8F5',
  orangeText: '#9B59F6',
  blueDark: '#2B7FE0',
  yellowDark: '#E6C200',
  redDark: '#D63050',
  logoRed: '#FF5FA8',
  serifAccent: '#7A3FE0',
  roomCode: '#9B59F6',
  scoreBorder: '#FF5FA8',
  pillBorder: '#9B59F6',
  panelRed: '#FF4D6D',
  panelYellow: '#FFE566',
  panelBody: '#FFF6FB',
};

export const fonts = {
  display: '800' as const,
  label: '700' as const,
  body: '600' as const,
  serif: 'serif' as const,
};

export const fontFamily = {
  bold: 'Fredoka-Bold',
  semibold: 'Fredoka-SemiBold',
};

export const radii = {
  sm: 14,
  md: 20,
  lg: 28,
  pill: 40,
  card: 24,
};

export const shadows = {
  logo: {
    textShadowColor: 'rgba(122,63,224,0.35)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 4,
  },
  button: {
    shadowColor: '#7A3FE0',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.28,
    shadowRadius: 6,
    elevation: 6,
  },
};
