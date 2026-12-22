import styles from './Stars.module.css';

export default function Stars({ value = 4.5 }) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={styles.stars}>
      <div>
        {stars.map((n) => {
          let className = styles.empty;

          if (value >= n) {
            className = styles.full;
          } else if (value >= n - 0.5) {
            className = styles.half;
          }

          return (
            <span key={n} className={className}>
              ★
            </span>
          );
        })}
      </div>
      <span className={styles.value}>{value}/5</span>
    </div>
  );
}
