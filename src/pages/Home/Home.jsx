import styles from "./Home.module.css"

export default function Home() {
  return (
    <div className={styles.gridWrapper}>
      <section className={styles.hero}>
        <img src="/public/assets/HeroAugustDesktopv1.webp" alt="" />
        <div className={styles.titleGroup}>
          <h1><span>believe</span> in finding it</h1>
          <h2>with the UK’s largest choice of homes</h2>
        </div>
        <div className={styles.searchPanel}>
          <h2>Search properties for sale and to rent</h2>
          <div className={styles.searchField}>
            <input
              className={styles.inputField}
              type="text"
              placeholder="e.g Bath, NW3, or Leeds station"
            />
            <div className={styles.btnGroup}>
              <button>For sale</button>
              <button>To rent</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
