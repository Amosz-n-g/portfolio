import { PERSON } from '../data/portfolio'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.copy}>
            © {year} {PERSON.name}
          </span>
          <span className={styles.sep}>//</span>
          <span className={styles.built}>BUILT WITH REACT + VITE</span>
        </div>
        <div className={styles.right}>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
            GH
          </a>
          {PERSON.linkedin && (
            <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>
              LI
            </a>
          )}
          <a href={`mailto:${PERSON.email}`} className={styles.link}>
            MAIL
          </a>
        </div>
      </div>
    </footer>
  )
}
