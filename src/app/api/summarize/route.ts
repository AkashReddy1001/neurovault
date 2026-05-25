import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",

      messages: [
        {
          role: "system",
          content: "You summarize notes clearly and briefly.",
        },
        {
          role: "user",
          content: body.text,
        },
      ],
    });

    return Response.json({
      summary: completion.choices[0].message.content,
    });

  } catch (error) {
    console.log(error);

    return Response.json({
      error: "Something went wrong",
    });
  }
}