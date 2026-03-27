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
});

export const LogoIcon = () => {
  const classes = useStyles();

  return (
    <svg
      className={classes.svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      role="img"
      aria-label="Platform Portal"
    >
      <rect
        className={classes.icon}
        x="4"
        y="4"
        width="28"
        height="28"
        rx="10"
      />
      <path
        className={classes.accent}
        d="M13 13h10c3.31 0 6 2.69 6 6s-2.69 6-6 6h-4v-4h4a2 2 0 0 0 0-4h-10z"
      />
      <path className={classes.accent} d="M13 13h4v12h-4z" />
    </svg>
  );
};
