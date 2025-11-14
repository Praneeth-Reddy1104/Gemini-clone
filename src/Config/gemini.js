


//node --version # should be >= 18
// npm install @google/generative-ai



// runChat.js

async function runChat(prompt) {
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': 'AIzaSyAYAQ1XzuWp_UlbGKuCtDI86OTfHM0Tl6A'
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt } // use dynamic prompt instead of hardcoded text
          ]
        }
      ]
    })
  };

  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();

    // Safely extract the response text
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠ No response text found";

    console.log("Gemini Response:", text);
    return text;

  } catch (error) {
    console.error("Error from Gemini API:", error);
    return "⚠ Something went wrong: " + error.message;
  } 
  return response.text();
  }


export default runChat;
