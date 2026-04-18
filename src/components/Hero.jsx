import { PERSON } from '../data/portfolio'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="about" className={styles.hero}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.topRow}>
          <div className={styles.coords}>
            <span className={styles.coordItem}>LAT 37.7749° N</span>
            <span className={styles.coordItem}>LON 122.4194° W</span>
            <span className={styles.coordItem}>{PERSON.location}</span>
          </div>
          <div className={styles.status}>
            <span className={styles.statusDot} />
            <span className={styles.statusText}>AVAILABLE FOR WORK</span>
          </div>
        </div>

        <div className={styles.mainBlock}>
          <div className={styles.nameBlock}>
            <div className={styles.namePrefix}>_</div>
            <h1 className={styles.nameDisplay}>{PERSON.name}</h1>
            <div className={styles.titleLine}>
              <span className={styles.titleArrow}>{'>'}</span>
              <span className={styles.titleText}>{PERSON.title}</span>
            </div>
          </div>

          <div className={styles.statementBlock}>
            <div className={styles.statementMeta}>
              <span className="label">ABOUT.TXT</span>
              <span className={styles.lineCount}>{PERSON.statement.length} LINES</span>
            </div>
            <div className={styles.statementBody}>
              {PERSON.statement.map((line, i) => (
                <p key={i} className={styles.statementLine}>
                  <span className={styles.lineNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.lineText}>{line}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.tagsRow}>
          {PERSON.tags.map(tag => (
            <span key={tag} className={styles.tag}>{tag}</span>
          ))}
        </div>

        <div className={styles.linksRow}>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
            <span className={styles.extLinkArrow}>↗</span> GITHUB
          </a>
          {PERSON.linkedin && (
            <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
              <span className={styles.extLinkArrow}>↗</span> LINKEDIN
            </a>
          )}
          <a href={`mailto:${PERSON.email}`} className={styles.extLink}>
            <span className={styles.extLinkArrow}>→</span> {PERSON.email}
          </a>
        </div>

      </div>
    </section>
  )
}
