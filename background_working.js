const API_KEY = "";
chrome.runtime.onMessage.addListener(
  async (request, sender, sendResponse) => {

    if (request.type === "TEST_AI") {

      try {

        const response = await fetch(
          "https://openrouter.ai/api/v1/chat/completions",
          {
            method: "POST",

            headers: {
              "Authorization": `Bearer ${API_KEY}`,
              "Content-Type": "application/json"
            },

            body: JSON.stringify({
              model: "google/gemma-3n-e4b-it",

              messages: [
                {
                  role: "user",
                  content: "Say hello in one sentence."
                }
              ],
                max_tokens: 50
            })
          }
        );

        const data = await response.json();

        console.log("FULL RESPONSE:", data);

        sendResponse({
          success: true,
          data
        });

      } catch (error) {

        console.error(error);

        sendResponse({
          success: false,
          error: error.message
        });

      }

      return true;
    }

  }
);