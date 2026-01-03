import openai from 'openai'
const client = new openai.OpenAI({
    apiKey: process.env.OPENAI_API_KEY
})

let history: {role: "user", content: string}[] = []
export async function explain(text:string){
    history.push({role: 'user', content: text})
    try {
        const response = await client.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: history
        })
        return (await response).choices[0]?.message.content
    } catch (error: any) {
        return error.message
    }
}