import styles from "./Navbar.module.css"
import { Link } from "react-router-dom"
import NavButton from "../Buttons/NavButton"
import { useState, useRef } from "react"
import { NAV_ITEMS } from "../../data/navData"

export default function Navbar() {
  const [activeKey, setActiveKey] = useState(null)
  const isOpen = !!activeKey

  return (
    <header
      className={`${styles.header} ${isOpen ? styles.headerOpen : ""}`}
      onMouseLeave={() => setActiveKey(null)}
    >
      <nav className={styles.navContainer}>
        <Link className={styles.logo} to="/">
          <img className={styles.logoitem} src="/public/assets/rightmove-logo.svg" alt="" />
        </Link>
        <div className={styles.buttonGroup}>
          {NAV_ITEMS.map((item, idx) => {
            const isLast = item.key === "overseas"

            return (
              <div
                key={item.key}
                className={`${styles.container} ${item.alignRight ? styles.alignRight : ""}`}
                onMouseEnter={() => setActiveKey(item.key)}
              >
                <NavButton last={isLast}>{item.label}</NavButton>

                {activeKey === item.key && item.columns?.length > 0 && (
                  <div className={styles.content}>
                    {item.columns.map((col, ci) => (
                      <ul key={ci}>
                        {col.items.map(link => (
                          <li key={link.label}>
                            <Link className={styles.subnavLink} to={link.to}>
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                )}
              </div>
            )
          })}

          <button className={styles.signinButton}>
            <span className={styles.signinLink}>
              <img src="/public/assets/user-icon.svg" alt="" />
              Sign in
            </span>
          </button>
        </div>
      </nav>
      <div className={styles.subnavBg}></div>
    </header>
  )
}
