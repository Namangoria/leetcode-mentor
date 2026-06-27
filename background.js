const API_KEY = "";

chrome.runtime.onMessage.addListener(
  async (request, sender, sendResponse) => {

    console.log("Message received:", request);

    if (request.type === "GET_HINT") {
        console.log("Level:", request.level);
        console.log("Problem:", request.problem);
      try {

        console.log("Starting OpenRouter request");
        
        let prompt = "";

        if(request.level === 1)
        {
            prompt = `
        You are a DSA mentor.

        Problem:
        ${request.problem}

        Give a hint that helps the student discover the brute-force solution.

        Maximum 20 words.

        Do not mention any data structures.
        Do not give code.
        `;
        }
        else if(request.level === 2)
        {
            prompt = `
        You are a DSA mentor.

        Problem:
        ${request.problem}

        The student already knows brute force.

        Give a hint that makes them think about improving time complexity.

        Maximum 20 words.

        Do not reveal the optimal solution.
        `;
        }
        else if(request.level === 3)
        {
            prompt = `
        You are a DSA mentor.

        Problem:
        ${request.problem}

        Guide the student toward a better approach.

        Maximum 20 words.

        Do not give code.
        `;
        }
        else
        {
            prompt = `
        You are a DSA mentor.

        Problem:
        ${request.problem}

        Give a strong hint toward the optimal solution.

        Do not provide code.

        Maximum 25 words.
        `;
        }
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
                  content: prompt
                }
              ],
              max_tokens: 100
            })
          }
        );

        console.log("Fetch completed");

        const data = await response.json();

        console.log("OpenRouter data:", data);

        let hint =
            data.choices?.[0]?.message?.content ||
            "No hint generated.";

        hint = hint.trim();

        console.log("Hint:", hint);

        sendResponse({
          hint: hint
        });

      } catch (error) {

        console.error("ERROR:", error);

        sendResponse({
          hint: "Something went wrong."
        });

      }

      return true;
    }
      
    if (request.type === "ANALYZE_CODE") {
        console.log("CODE RECEIVED:");
        console.log(request.code);
      try {

        const prompt = `
          Problem:
          ${request.problem}

          Student Code:
          ${request.code}

          You are a DSA mentor.

          Do NOT provide code.
          Do NOT provide the solution.

          Point out one inefficiency or optimization opportunity.

          Maximum 50 words.
          `;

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
                  content: prompt
                }
              ],
              max_tokens: 100
            })
          }
        );

        const data = await response.json();

        const analysis =
          data.choices?.[0]?.message?.content ||
          "No analysis available.";
        console.log("ANALYSIS:", analysis);

        sendResponse({
          analysis: analysis
        });

      } catch (error) {

        sendResponse({
          analysis: "Analysis failed."
        });

      }

      return true;
    }



if (request.type === "ROADMAP") {

    try {

        const problemTitle = request.problem.split("\n")[0];

const prompt = `
You are an expert DSA mentor.

Current Problem:
${problemTitle}

Problem Description:
${request.problem}

Create a learning roadmap for this exact LeetCode problem.

Rules:
- Use "${problemTitle}" as the Current Problem.
- Do NOT change the current problem name.
- Under "Solve Before", recommend 3-5 easier real LeetCode problems.
- Under "Solve Next", recommend 3-5 harder real LeetCode problems.
- Mention ONLY actual LeetCode problem names.
- Do NOT recommend concepts like "Binary Search" or "Two Pointer Approach".
- Under "Skills Learned", list concepts, not problems.
- Keep the recommendations in logical learning order.

Return in exactly this format:

Prerequisites
- ...

Solve Before
- ...

Current Problem
- ${problemTitle}

Solve Next
- ...

Skills Learned
- ...

Do not provide code.
Maximum 180 words.
`;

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
                  content: prompt
                }
              ],
              max_tokens: 250
            })
          }
        );

        const data = await response.json();

        const roadmap =
          data.choices?.[0]?.message?.content ||
          "No roadmap available.";

        sendResponse({
          roadmap: roadmap
        });

    } catch (error) {

        console.error(error);

        sendResponse({
            roadmap: "Could not generate roadmap."
        });

    }

    return true;
}



    if (request.type === "INTERVIEW_MODE") {

  try {

    const prompt = `
You are a FAANG interviewer.

Problem:
${request.problem}

Generate exactly 3 interview questions.

Rules:
1. Output ONLY the questions.
2. No introduction.
3. No explanation.
4. No hints.
5. Number them 1, 2, 3.
6. Each question must be one sentence.
7. Maximum 20 words per question.
`;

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
              content: prompt
            }
          ],
          max_tokens: 200
        })
      }
    );

    const data = await response.json();

    const questions =
      data.choices?.[0]?.message?.content ||
      "No questions generated.";

    sendResponse({
      questions: questions
    });

  } catch (error) {

    console.error(error);

    sendResponse({
      questions: "Interview mode failed."
    });

  }

  return true;
  }
  }
);