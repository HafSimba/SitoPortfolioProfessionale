import ReactMarkdown from 'react-markdown';
import { useNavigate } from 'react-router-dom';
import { localizePath, type Locale } from '../../utils/locale';
import styles from './AIChat.module.css';

interface MessageContentProps {
    content: string;
    locale: Locale;
    closeChat: () => void;
}

export function MessageContent({ content, locale, closeChat }: MessageContentProps) {
    const navigate = useNavigate();
    return (
        <ReactMarkdown components={{
            p: ({ children }) => <div className={styles.mdParagraph}>{children}</div>,
            a: ({ href, children }) => {
                if (href?.startsWith('/') || href?.startsWith('#')) {
                    return (
                        <button className={styles.internalLink} onClick={() => {
                            closeChat();
                            navigate(localizePath(href, locale));
                        }}>
                            {children}
                        </button>
                    );
                }
                return <a href={href} target="_blank" rel="noopener noreferrer" className={styles.mdLink}>{children}</a>;
            },
            strong: ({ children }) => <strong className={styles.mdStrong}>{children}</strong>,
            em: ({ children }) => <em className={styles.mdEm}>{children}</em>,
            code: ({ children }) => <code className={styles.mdCode}>{children}</code>,
            li: ({ children }) => <li className={styles.mdLi}>{children}</li>,
        }}>
            {content}
        </ReactMarkdown>
    );
}
