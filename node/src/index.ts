import "dotenv/config"
import { explain } from "./functions/explain.js";
import readline from 'readline'
import { streamText } from "./utils/streamText.js";
import { startLoading, stopLoading } from "./utils/loadingdots.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function ask(question: string) {
  return new Promise(resolve => rl.question(question, resolve))
}

async function main() {
  while (true) {
    const question = await ask("Enter your question: ") as string

    if (question.toLowerCase() === 'exit') {
      console.log('Goodbye!');
      break;
    }
    if (question == "") {
      console.log('You did not enter a question.');
    }
    else {
      startLoading();
      const answer = await explain(question)
      stopLoading();
      streamText(answer)
    }
  }
}

main()