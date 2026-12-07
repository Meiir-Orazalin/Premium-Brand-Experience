import type { Locale } from "@/i18n/locales";
import { directions, type Branch } from "./model";
import styles from "./branch-detail.module.scss";

export function BranchVisit({
  branch,
  locale,
  labels,
}: {
  branch: Branch;
  locale: Locale;
  labels: { visit: string; address: string; hours: string; directions: string };
}) {
  const address = branch.address?.[locale];
  const hours = branch.hours?.[locale];
  const route = directions(branch);
  if (!address && !hours && !route) return null;

  return (
    <section className={styles.visit} aria-label={labels.visit}>
      {(address || hours) && (
        <dl className={styles.facts}>
          {address && (
            <div>
              <dt>{labels.address}</dt>
              <dd>{address}</dd>
            </div>
          )}
          {hours && (
            <div>
              <dt>{labels.hours}</dt>
              <dd>{hours}</dd>
            </div>
          )}
        </dl>
      )}
      {route && (
        <a className={styles.route} href={route}>
          {labels.directions}
          <span aria-hidden="true">↗</span>
        </a>
      )}
    </section>
  );
}
