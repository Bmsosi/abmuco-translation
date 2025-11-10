// src/components/LocalizationForm.jsx
function LocalizationForm() {
  return (
    <div>
      <h2>Localization Service</h2>
      <p>Fill out the form to request localization services.</p>
      <form>
        <label>
          Content to localize:
          <textarea placeholder="Enter your content here..." />
        </label>
        <br />
        <label>
          Target language:
          <input type="text" placeholder="e.g., French, Japanese" />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default LocalizationForm;
