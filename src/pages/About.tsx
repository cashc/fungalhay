import PageHeader from "../components/PageHeader";
import Photo from "../components/Photo";
import PhotoGallery from "../components/PhotoGallery";
import ProfileLinks from "../components/ProfileLinks";
import Section from "../components/Section";
import TeacherCard from "../components/TeacherCard";
import Timeline from "../components/Timeline";
import { about, profileLinksById, teachers, visible } from "../lib/content";

export default function About() {
  const shownTeachers = visible(teachers.teachers);
  return (
    <>
      <PageHeader meta={about.meta} heading={about.heading} />
      <div className="container pb-5">
        <div className="row g-5">
          <div className="col-lg-7">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <p className="fw-semibold">{about.closing}</p>
            <div className="bg-primary bg-opacity-10 rounded-3 p-3 mt-4">
              <p className="mb-2">{about.highlights.join(" · ")}</p>
              <ProfileLinks links={profileLinksById(about.profileLinks)} />
            </div>
          </div>
          <div className="col-lg-5">
            <Photo image={about.portrait} ratio="1x1" sizes="(min-width: 992px) 40vw, 100vw" eager />
          </div>
        </div>
      </div>

      <Section variant="green">
        <div className="row g-5">
          <div className="col-lg-5">
            <h2 className="mb-4">{about.educationHeading}</h2>
            <Timeline entries={about.education} />
          </div>
          <div className="col-lg-7">
            <h2 className="mb-4">{about.experienceHeading}</h2>
            <Timeline entries={about.experience} />
          </div>
        </div>
      </Section>

      <Section heading={about.galleryHeading}>
        <PhotoGallery images={about.gallery} />
      </Section>

      {shownTeachers.length > 0 && (
        <Section heading={about.teachersHeading} intro={about.teachersIntro} variant="tinted">
          <div className="row g-4">
            {shownTeachers.map((t) => (
              <div key={t.name} className="col-md-6 col-lg-4">
                <TeacherCard teacher={t} />
              </div>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
