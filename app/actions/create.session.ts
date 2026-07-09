"use server";
import { auth } from "@clerk/nextjs/server";
import { WORKFLOW_ID } from "@/lib/config";
export async function createSession() {
  const { userId } = await auth();
  const apiKey = process.env.OPEN_API_KEY;
  if (!apiKey) {
    throw new Error("open api key not found");
  }
  const response = await fetch("https://api.openai.com/v1/chatkit/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "OpenAI-Beta": "chatkit_beta=v1",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      //   workflow: { id: "wf_68df4b13b3588190a09d19288d4610ec0df388c3983f58d1" },
      workflow: { id: WORKFLOW_ID },

      user: userId,
    }),
  });
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }
  const data = await response.json();
  return data.client_secret as string;
}
