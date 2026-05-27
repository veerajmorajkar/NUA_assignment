import styles from './Button.module.scss';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
}

export function Button({ variant = 'primary', size = 'md', fullWidth = false, loading = false, disabled, children, className, ...rest }: ButtonProps) {
  return (
    <button
      className={[
        styles.btn, 
        styles[variant], 
        styles[size], 
        fullWidth ? styles.fullWidth : '', 
        loading ? styles.loading : '', 
        className ?? ''
      ].join(' ').trim()}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : null}
      <span className={loading ? styles.hiddenLabel : ''}>{children}</span>
    </button>
  );
}
