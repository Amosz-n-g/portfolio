import { useState } from 'react'
import { VIDEOS } from '../data/portfolio'
import styles from './Videos.module.css'

function VideoCard({ video, index }) {
  const [loaded, setLoaded] = useState(false)
  const [active, setActive] = useState(false)

  const embedUrl = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`
  const thumbUrl = `https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg`

  function handleActivate() {
    setActive(true)
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <span className={styles.cardIndex}>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.cardType}>{video.type}</span>
      </div>

      <div className={styles.embedWrap} onClick={handleActivate}>
        {active ? (
          <iframe
            src={embedUrl}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.iframe}
            onLoad={() => setLoaded(true)}
          />
        ) : (
          <div className={styles.thumbWrap}>
            <img
              src={thumbUrl}
              alt={video.title}
              className={styles.thumb}
              onError={(e) => { e.target.style.opacity = '0' }}
            />
            <div className={styles.playOverlay}>
              <div className={styles.playBtn}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className={styles.playLabel}>PLAY</span>
            </div>
            <div className={styles.scanlines} />
          </div>
        )}
      </div>

      <div className={styles.cardInfo}>
        <h3 className={styles.cardTitle}>{video.title}</h3>
        <span className={styles.cardVenue}>{video.venue}</span>
      </div>
    </div>
  )
}

export default function Videos() {
  return (
    <section id="videos" className={styles.section}>
      <div className="container">
        <div className="section-header">
          <span className="label">TALKS & SCREENCASTS</span>
          <div className="section-header-line" />
          <span className="section-index">[ {VIDEOS.length} ENTRIES ]</span>
        </div>

        <div className={styles.grid}>
          {VIDEOS.map((video, i) => (
            <VideoCard key={video.id} video={video} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
