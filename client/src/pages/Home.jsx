import ServiceCard from "../components/ServiceCard";

function Home() {
  const services = [
    { title: "Translation", description: "Convert your text to any language." },
    {
      title: "Localization",
      description: "Adapt your content to target cultures.",
    },
    { title: "Transcription", description: "Convert audio/video to text." },
    { title: "Subtitling", description: "Add subtitles to your videos." },
  ];

  return (
    <div className="page">
      <h1>Welcome to Abmuco Translation Services</h1>
      <div className="services-grid">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </div>
  );
}

export default Home;
