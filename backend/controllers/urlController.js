import { GoogleGenAI } from "@google/genai";
import 'dotenv/config';

const client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model_id = "gemini-2.5-flash";

async function chatUrl(req, res) {
    try {
        console.log('in chatUrl');
        const { url, message } = req.body;
        console.log('url --- : ', url, '    ||  message:---- ', message);
        if (!url || !message)
            return res.status(400).json({ error: "Missing url or message" });

        const contents = [
            `${url} -> ${message} -> You assist a NASA scientist reviewing research documents. Provide concise, scientifically accurate summaries.`
        ];

        const response = await client.models.generateContent({
            model: model_id,
            contents,
            config: {
                tools: [{ urlContext: {} }], // Official camelCase key
            },
        });

        const reply = response.candidates[0].content.parts
            .map((part) => part.text)
            .join("\n");
        console.log('reply----: ', reply);
        res.json({ reply, urlContextMetadata: response.candidates[0].urlContextMetadata });
    } catch (err) {
        console.error("Error in chatUrl:", err);
        res.status(500).json({ error: err.message || "Something went wrong" });
    }
}


export { chatUrl };