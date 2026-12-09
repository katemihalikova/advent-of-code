// == PART 1 ==

function part1(input: string): number {
  let grid = input
    .split("\n")
    .map(row => [...row]);

  while (true) {
    let wasChanged = false;

    grid.forEach((row, r) => {
      row.forEach((trace, c) => {
        if (trace !== ".") return;

        let sides = Object.entries({
          top: grid[r - 1]?.[c],
          bottom: grid[r + 1]?.[c],
          left: row[c - 1],
          right: row[c + 1],
        }) as Array<["top" | "bottom" | "left" | "right", string | undefined]>;

        // check if has two connected traces
        let connectedSides = sides.filter(([side, neighbour]) => {
          return {
            top: "7|F",
            bottom: "J|L",
            left: "L-F",
            right: "J-7",
          }[side].includes(neighbour!);
        }).map(([side]) => side);

        if (connectedSides.length === 2) {
          row[c] = {
            "top,bottom": "|",
            "top,left": "J",
            "top,right": "L",
            "bottom,left": "7",
            "bottom,right": "F",
            "left,right": "-",
          }[connectedSides.join(",")]!;

          wasChanged = true;
          return;
        }

        // check if has two unconnected sides (edge or obstruction or a trace that isn't connected)
        let unconnectedSides = sides.filter(([side, trace]) => {
          return ["#", undefined, ...{
            top: "J-L",
            bottom: "7-F",
            left: "7|J",
            right: "F|L",
          }[side]].includes(trace);
        }).map(([side]) => side);

        if (unconnectedSides.length === 2) {
          row[c] = {
            "top,bottom": "-",
            "top,left": "F",
            "top,right": "7",
            "bottom,left": "L",
            "bottom,right": "J",
            "left,right": "|",
          }[unconnectedSides.join(",")]!;

          wasChanged = true;
        }
      });
    });

    if (!wasChanged) break;
  }

  return grid.reduce((acc, row, r) => acc + row.reduce((acc, cell, c) => acc + ({"|": 2, "-": 3, "F": 5, "7": 7, "L": 11, "J": 13}[cell] ?? 0) * (1 + r + c * 1000), 0), 0)
}

// == ASSERTS ==

console.assert(part1(`\
...#..
......
F...F.
L..7..
......
...#..`) === 290521);
console.assert(part1(`\
F-7
|#|
L-J`) === 50104);
console.assert(part1(`\
..........
.|.F..|...
..|....-..
...L.F-..J
L...#...-.
.....-...|
..7#L..|..
|.........
..||..-.-.
..........`) === 1853455);
