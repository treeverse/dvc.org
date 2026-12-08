import Link from '../../Link'

import * as styles from './styles.module.css'

const COURSE_URL =
  'https://learn.dvc.org'

export const AlertContent = () => (
  <Link className={styles.alertLink} href={COURSE_URL}>
    <span className={styles.message}>
      New Online Course: Reproducible ML with DVC
    </span>
    <span className={styles.cta}>Start now</span>
  </Link>
)
