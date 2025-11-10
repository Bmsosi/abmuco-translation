import ServiceCard from "../components/ServiceCard";

function About() {
  const services = [
    { title: "Translation", description: "Convert text to any language." },
    { title: "Localization", description: "Adapt content to cultures." },
    { title: "Transcription", description: "Audio/video to text." },
    { title: "Subtitling", description: "Add subtitles to videos." },
  ];

  return (
    <div className="page">
      <h1>About Us</h1>
      <p>
        We provide professional services to help you reach global audiences.
      </p>

      <div className="services-grid">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </div>
  );
}

export default About;
