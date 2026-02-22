import { useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

export function Footer() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer} role="contentinfo">
            <div className={`container ${styles.inner}`}>
                <p className={styles.credit}>
                    {t('footer.credit')} {year}
                </p>
            </div>
        </footer>
    );
}
