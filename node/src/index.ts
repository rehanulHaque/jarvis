import "dotenv/config"
import { explain } from "./functions/explain.js";
import readline from 'readline'
import { streamText } from "./utils/streamText.js";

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
let loader: any;
function startLoading() {
  const P = [".  ", ".. ", "..."];
  let x = 0;

  loader = setInterval(() => {
    process.stdout.write(`\Thinking ${P[x++]}`);
    x %= P.length;
  }, 300);
}

function stopLoading() {
  clearInterval(loader);
  process.stdout.write("\rDone!           \n");
}
main()

// streamText("hello this is a test of the stream text function in nodejs and typescript ")