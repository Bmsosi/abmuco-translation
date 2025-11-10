// src/components/TranscriptionForm.jsx
function TranscriptionForm() {
  return (
    <div>
      <h2>Transcription Service</h2>
      <p>Upload your audio or video file for transcription.</p>
      <form>
        <label>
          Upload file:
          <input type="file" accept="audio/*,video/*" />
        </label>
        <br />
        <label>
          Language:
          <input type="text" placeholder="Language of the recording" />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default TranscriptionForm;
