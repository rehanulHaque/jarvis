export function loadingDots() {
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