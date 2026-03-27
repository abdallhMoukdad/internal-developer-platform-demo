import { makeStyles } from '@material-ui/core';

const useStyles = makeStyles({
  svg: {
    width: 'auto',
    height: 28,
  },
  icon: {
    fill: '#0f172a',
  },
  accent: {
    fill: '#f97316',
  },
  title: {
    fill: '#0f172a',
    fontSize: 17,
    fontWeight: 700,
  },
  subtitle: {
    fill: '#475569',
    fontSize: 7,
    letterSpacing: 1.4,
    textTransform: 'uppercase' as const,
  },
});

export const LogoFull = () => {
  const classes = useStyles();

  return (
    <svg
      className={classes.svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 230 36"
      role="img"
      aria-label="Platform Portal"
    >
      <rect
        className={classes.icon}
        x="0"
        y="4"
        width="28"
        height="28"
        rx="10"
      />
      <path
        className={classes.accent}
        d="M9 13h10c3.31 0 6 2.69 6 6s-2.69 6-6 6h-4v-4h4a2 2 0 0 0 0-4H9z"
      />
      <path className={classes.accent} d="M9 13h4v12H9z" />
      <text className={classes.title} x="40" y="17">
        Platform Portal
      </text>
      <text className={classes.subtitle} x="40" y="28">
        developer platform demo
      </text>
    </svg>
  );
};
