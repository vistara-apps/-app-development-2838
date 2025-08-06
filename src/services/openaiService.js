import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateLessonContent = async (topic, difficulty = 'beginner') => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: `You are an expert blockchain educator. Create engaging, interactive lesson content for ${difficulty} level learners. Make complex concepts simple and include practical examples.`
        },
        {
          role: "user",
          content: `Create a comprehensive lesson about "${topic}" in blockchain. Include:
          1. Clear explanation of the concept
          2. Real-world examples
          3. 3 interactive questions with multiple choice answers
          4. Key takeaways
          Format the response as JSON with sections: explanation, examples, questions, keyTakeaways`
        }
      ],
      max_tokens: 2000,
    });

    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error('Error generating lesson content:', error);
    return null;
  }
};

export const generateUseCaseExplanation = async (useCase, industry) => {
  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a blockchain consultant explaining real-world applications. Make technical concepts accessible to non-technical users."
        },
        {
          role: "user",
          content: `Explain how blockchain is used in "${useCase}" within the ${industry} industry. Include:
          1. Problem being solved
          2. How blockchain helps
          3. Benefits and challenges
          4. Real companies using this
          Format as JSON with sections: problem, solution, benefits, challenges, examples`
        }
      ],
      max_tokens: 1500,
    });

    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error('Error generating use case explanation:', error);
    return null;
  }
};