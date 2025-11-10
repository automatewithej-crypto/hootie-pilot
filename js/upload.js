document.addEventListener('DOMContentLoaded', () => {
  const uploadForm = document.getElementById('uploadForm');
  const fileInput = document.getElementById('fileInput');
  const fileNameDisplay = document.getElementById('fileNameDisplay');
  const uploadBtn = document.getElementById('uploadBtn');
  const message = document.getElementById('message');

  // Display selected file names
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      const names = Array.from(fileInput.files).map(f => f.name);
      fileNameDisplay.textContent = `Selected file${names.length > 1 ? 's' : ''}: ${names.join(', ')}`;
    } else {
      fileNameDisplay.textContent = "";
    }
  });

  // Handle form submission
  uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (fileInput.files.length === 0) {
      message.textContent = "Please select at least one file!";
      message.classList.add("text-red-500");
      return;
    }

    uploadBtn.disabled = true;
    uploadBtn.textContent = "Uploading...";
    message.textContent = "";
    message.classList.remove("text-red-500", "text-green-500");

    try {
      // Send each file separately to the Webhook node
      // Create FormData once
      const formData = new FormData();

      // Append all files using the desired key
      for (const file of fileInput.files) {
        formData.append("Upload_PDF_File", file);
      }

      // Send all files at once
      try {
        const response = await fetch(
          'https://automatewithej.app.n8n.cloud/form/bc4d03ce-c504-4c94-aba2-31430501c482',
          {
            method: 'POST',
            body: formData
          }
        );

        if (!response.ok) throw new Error("Network response was not OK");

        console.log("Files uploaded successfully!");
      } catch (err) {
        console.error("Upload failed:", err);
      }


      message.textContent = "Files uploaded and workflow triggered successfully!";
      message.classList.add("text-green-500");

    } catch (err) {
      console.error(err);
      message.textContent = "Upload failed or webhook not triggered. Please try again.";
      message.classList.add("text-red-500");

    } finally {
      uploadBtn.disabled = false;
      uploadBtn.textContent = "Upload";
      fileInput.value = "";
      fileNameDisplay.textContent = "";
    }
  });
});
