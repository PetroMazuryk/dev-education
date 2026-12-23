import { CodeBlock } from '../CodeBlock/CodeBlock';
import { InlineCode } from '../InlineCode/InlineCode';
import { TableBlok } from '../../components/TableBlok/TableBlok';
import { Image } from '../Image/Image';

import styles from './LessonBlock.module.css';

export const LessonBlock = ({ task }) => {
  const {
    id,
    title,
    link,
    links,
    requirements,
    description,
    inlineCode,
    starterCode,
    solution,
    language = 'javascript',
    images,
  } = task;

  return (
    <section className={styles.block}>
      <h3 className={styles.title}>
        <span className={styles.number}>{id}</span> {title}
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            ▶ Відео YouTube
          </a>
        )}
        {links?.length > 0 && (
          <div className={styles.links}>
            {links.map(({ sources, url }, index) => (
              <a
                key={index}
                href={url}
                target="_blank"
                rel="noreferrer"
                className={styles.link}
              >
                {sources}
              </a>
            ))}
          </div>
        )}
      </h3>

      {requirements && (
        <ul className={styles.requirements}>
          {requirements.map((req, index) => (
            <li key={`${req}-${index}`}>{req}</li>
          ))}
        </ul>
      )}

      {inlineCode && (
        <p className={styles.inline}>
          <InlineCode>{inlineCode}</InlineCode>
        </p>
      )}

      {starterCode && <CodeBlock code={starterCode} language={language} />}

      {solution && (
        <details className={styles.solution}>
          <summary className={styles.summary}>Показати рішення</summary>
          <CodeBlock code={solution} language={language} />
          {description && <p className={styles.description}>{description}</p>}
        </details>
      )}

      {images && (
        <div className={styles.gallery}>
          {images.map((img, index) => (
            <Image key={index} src={img} alt={`img-${index}`} />
          ))}
        </div>
      )}

      {task.tableData && (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <TableBlok item={task} />
        </div>
      )}
    </section>
  );
};
