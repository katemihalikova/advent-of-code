// == PART 1 ==

function part1(input: string): number {
  let buttons = input.split(" ").map<(time: number) => number>(button => {
    let parts = button.match(/\[(?:([\*\/])?(\d)(?:->(\d))?|(\w+))\]/) as [string, string, string, string, string];
    if (parts[1] === "*") return time => time * Number(parts[2]);
    if (parts[1] === "/") return time => Math.floor(time / Number(parts[2]));
    if (parts[3]) return time => Number(String(time).replaceAll(parts[2], parts[3]));
    if (parts[4] === "oct") return time => Number(time.toString(8));
    if (parts[4] === "bksp") return time => Math.floor(time / 10);
    return time => time * 10 + Number(parts[2]);
  });

  let times = new Set<number>();

  function pressButton(time: number, count: number): void {
    times.add(time);

    if (count <= 3) {
      for (let button of buttons) {
        pressButton(button(time), count + 1);
      }
    }
  }

  pressButton(0, 1);

  return [...times].reduce((sum, time) => sum + time, 0);
}

// == PART 2 ==

function part2(input: string): number {
  let buttons = input.split(" ").map<(time: number) => number>(button => {
    let parts = button.match(/\[(?:([\*\/])?(\d)(?:->(\d))?|(\w+))\]/) as [string, string, string, string, string];
    if (parts[1] === "*") return time => time * Number(parts[2]);
    if (parts[1] === "/") return time => Math.floor(time / Number(parts[2]));
    if (parts[3]) return time => Number(String(time).replaceAll(parts[2], parts[3]));
    if (parts[4] === "oct") return time => Number(time.toString(8));
    if (parts[4] === "bksp") return time => Math.floor(time / 10);
    return time => time * 10 + Number(parts[2]);
  });

  let times = new Set([0]);

  while (true) {
    let previousSize = times.size;

    for (let time of times) {
      for (let button of buttons) {
        let newTime = button(time);
        if (newTime <= 9999) times.add(newTime);
      }
    }

    if (previousSize === times.size) return [...times].reduce((sum, time) => sum + time, 0);
  }
}

// == ASSERTS ==

console.assert(part1(`[9] [*9] [/2] [1->9] [oct] [bksp]`) === 4268);

console.assert(part2(`[9] [*9] [/2] [1->9] [oct] [bksp]`) === 35332647);
