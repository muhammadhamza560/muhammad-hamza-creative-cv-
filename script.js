
async function downloadCV() {
  const button = document.getElementById("downloadBtn");

  if (!button || button.disabled) return;

  button.textContent = "Preparing PDF...";
  button.disabled = true;

  try {

    // Wait for fonts
    await document.fonts.ready;

    // Wait for images
    const images = Array.from(document.images);

    await Promise.all(
      images.map(async (img) => {

        if (img.complete) {
          if (img.decode) {
            try {
              await img.decode();
            } catch (error) {
              console.warn("Image decoding failed:", error);
            }
          }

          return;
        }

        await new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });

      })
    );

    // Update button
    button.textContent = "Opening PDF...";
    
    // Open browser print dialog
    window.print();

  } catch (error) {

    console.error("PDF preparation failed:", error);

    window.print();

  } finally {

    button.textContent = "Download CV / Save as PDF";
    button.disabled = false;

  }
}


// Restore button after printing

window.addEventListener("afterprint", () => {

  const button = document.getElementById("downloadBtn");

  if (button) {
    button.textContent = "Download CV / Save as PDF";
    button.disabled = false;
  }

});
