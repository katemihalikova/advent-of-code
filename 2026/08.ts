// == PARTS 1 & 2 ==

function bothParts(input: string, startAdd: number = 0): string {
  let seed = input.match(/Seed: (\w+)/)![1]!;
  let start = Number(input.match(/Password start: (\d+)/)![1]) + startAdd;
  let length = Number(input.match(/Password length: (\d+)/)![1]);

  let password = "";

  for (let position = start - 1; position < start - 1 + length; position++) {
    let index = position;

    while(index >= seed.length) {
      let step = Math.floor(Math.sqrt(2 * (index - seed.length)));
      let before = 1/2 * step * (step + 1) + seed.length;

      if (before > index) {
        before -= step;
        step--;
      }

      index = 2 * step - index + before;
    }

    password += seed[index];
  }

  return password;
}

// == ASSERTS ==

console.assert(bothParts(`Seed: abcde\nPassword start: 60\nPassword length: 8`) === "dceacbed");

console.assert(bothParts(`Seed: abcde\nPassword start: 60\nPassword length: 8`, 100000000000000) === "edebcaac");
