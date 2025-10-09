import styles from "./NavButton.module.css"
import { NavLink } from "react-router-dom"

export default function NavButton({children, last = false}) {
  return (
    <div className={`${styles.navitem} ${last ? styles.last : ""}`}>
      <NavLink className={styles.navitemLink} to="#">
        {children}
      </NavLink>
    </div>
  )
}
