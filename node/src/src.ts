import "dotenv/config"
import promptSync from 'prompt-sync';
import { explain } from "./functions/explain.js";
const prompt = promptSync({ sigint: true });

let name;
let loading = true

while (true) { // Loop indefinitely
    name = prompt('Enter your question: ');

    if (name.toLowerCase() === 'exit') {
        console.log('Goodbye!');
        break;
    }

    if (name) {
        loadingDots()
        explain(name)
        setTimeout(() => {
            loading = false
        }, 5000)
    } else {
        console.log('You did not enter a name.');
    }
}

function loadingDots() {
    const P = [".  ", ".. ", "..."];
    let x = 0;

    const loadingDots = setInterval(() => {
        process.stdout.write(`\rLoading ${P[x++]}`);
        x %= P.length;
    }, 300);

    setTimeout(() => {
        clearInterval(loadingDots);
        process.stdout.write('\rLoading complete!   \n');
    }, 5000);

}