import styles from "./styles.module.css";

function Btn() {
  const icons = ["apple", "google2", "xtw"];

  return (
    <ul className={styles.list}>
      {icons.map((icon, index) => {
        return (
          <li key={index}>
            <a className={styles.link}>
              <svg className={styles.img}>
                <use href={`/sprite.svg#${icon}`} />
              </svg>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default Btn;
