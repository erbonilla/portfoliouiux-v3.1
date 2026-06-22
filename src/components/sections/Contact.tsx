import { Button } from "@/components/ui/Button";
import { profile } from "@/lib/content";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <section className={styles.contact} aria-labelledby="contact-title">
      <h2 id="contact-title">{profile.contactHeadline}</h2>
      <p>{profile.availability}</p>
      <div className={styles.actions}>
        <Button href={`mailto:${profile.email}`}>Email Edgar</Button>
        <Button href={profile.linkedin} variant="secondary">
          LinkedIn
        </Button>
        <Button href={profile.resumes.en} download variant="muted">
          Resume EN
        </Button>
      </div>
    </section>
  );
}
