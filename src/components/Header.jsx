import { PERSON } from '../data/portfolio'
import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.logo}>
          <span className={styles.bracket}>[</span>
          <span className={styles.name}>{PERSON.name}</span>
          <span className={styles.bracket}>]</span>
        </div>
        <nav className={styles.nav}>
          <a href="#about" className={styles.navLink}>ABOUT</a>
          <span className={styles.navDivider}>/</span>
          <a href="#projects" className={styles.navLink}>PROJECTS</a>
          <span className={styles.navDivider}>/</span>
          <a href="#videos" className={styles.navLink}>TALKS</a>
          <span className={styles.navDivider}>/</span>
          <a href={`mailto:${PERSON.email}`} className={`${styles.navLink} ${styles.navContact}`}>CONTACT</a>
        </nav>
      </div>
    </header>
  )
}
