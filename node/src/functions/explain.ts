import openai from 'openai'
const client = new openai.OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

export async function explain(text:string){
    try {
        const response = await client.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                {role: 'user', content: text}
            ]
        })
        return (await response).choices[0]?.message.content
    } catch (error: any) {
        return error.message
    }
}