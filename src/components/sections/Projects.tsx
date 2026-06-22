import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/lib/content";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section className={styles.projects} id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected work</h2>
      <div className={styles.rows}>
        {projects.map((project) => (
          <article className={styles.row} data-accent={project.accent} key={project.title}>
            <div className={styles.media}>
              {"notifyUrl" in project ? (
                <video src={project.image} muted playsInline loop controls preload="metadata" />
              ) : (
                <Image
                  src={project.image}
                  alt={`${project.title} interface mockup`}
                  fill
                  sizes="(max-width: 860px) 100vw, 52vw"
                />
              )}
            </div>
            <div className={styles.copy}>
              <p>{project.eyebrow}</p>
              <h3>{project.title}</h3>
              <span>{project.summary}</span>
              <div className={styles.chips}>
                {project.chips.map((chip) => (
                  <Tag key={chip}>{chip}</Tag>
                ))}
              </div>
              <div className={styles.actions}>
                {"notifyUrl" in project ? (
                  <Button href={project.notifyUrl} variant="secondary">
                    Notify me
                  </Button>
                ) : (
                  <>
                    <Button href={project.caseStudyUrl}>View case study</Button>
                    <Button href={project.liveUrl} variant="muted">
                      Live product
                    </Button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
