let loader: any;
export function startLoading() {
  const P = [".  ", ".. ", "..."];
  let x = 0;

  loader = setInterval(() => {
    process.stdout.write(`\Thinking ${P[x++]}`);
    x %= P.length;
  }, 300);
}

export function stopLoading() {
  clearInterval(loader);
  process.stdout.write("\rDone!           \n");
}