import { getContent } from "@/lib/i18n/server";
import { nearbyPoints } from "@/lib/location";
import { SectionHeading } from "./SectionHeading";
import { LocationGlyph } from "./LocationIcons";
import { LocationMap } from "./LocationMap";
import { DirectionsDialog } from "./DirectionsDialog";
import styles from "./LocationSection.module.css";

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as React.CSSProperties;

export async function LocationSection() {
  const copy = (await getContent()).location;
  return (
    <section id="localizacao" className={styles.section} aria-labelledby="location-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <SectionHeading id="location-title" title={copy.title} />
          <div data-reveal="fade" style={delay(200)}>
            <p className={styles.description}>{copy.description}</p>
            <p className={styles.place} data-location-place><LocationGlyph name="pin" className={styles.placeIcon} />{copy.place}</p>
          </div>
          <ul className={styles.points} aria-label={copy.pointsLabel}>
            {nearbyPoints.map((point, index) => (
              <li key={point.icon} className={styles.point} data-location-point data-reveal="rule" style={delay(120 + index * 90)}>
                <LocationGlyph name={point.icon} className={styles.pointIcon} />
                <span>{copy.pointLabels[point.icon]}{point.detail && <><span className={styles.separator} aria-hidden="true"> · </span><span className={styles.detail}><span className={styles.srOnly}>{copy.pointDistance}</span>{point.detail}</span></>}</span>
              </li>
            ))}
          </ul>
          <div className={styles.actions} data-reveal="fade" style={delay(320)}>
            <DirectionsDialog label={copy.action} className={styles.action} />
          </div>
        </div>
        <div data-reveal="fade" style={delay(160)}>
          <div className={styles.map}><LocationMap /></div>
          <p className={styles.mapCredits}>{copy.credits.map} <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer" data-underline="static">OpenFreeMap</a> · © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener noreferrer" data-underline="static">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" data-underline="static">{copy.credits.osm}</a></p>
        </div>
      </div>
    </section>
  );
}
