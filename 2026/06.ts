// == PART 1 ==

function part1(input: string): string {
  let connections = input
    .split("\n")
    .map(line => line.split(/\D/) as [string, string, ...string[]])
    .reduce<Record<string, string[]>>((acc, [from, ...tos]) => {
      if (!acc[from]) acc[from] = [];
      for (let to of tos) {
        if (!acc[to]) acc[to] = [];
        acc[from].push(to);
        acc[to].push(from);
      }
      return acc;
    }, {});

  let corners = Object.entries(connections).filter(([, connections]) => connections.length <= 2).map(([light]) => light);

  type Path = [string, string, ...string[]];

  function findPath(from: string, to: string): Path {
    let paths = [[from]];
    let visited = new Set();

    while (true) {
      let nextPaths = [];

      for (let path of paths) {
        let curr = path.at(-1)!;

        for (let nextLight of connections[curr]!) {
          if (visited.has(nextLight)) continue;
          let nextPath = [...path, nextLight];
          if (nextLight === to) return nextPath as Path;
          nextPaths.push(nextPath);
          visited.add(nextLight);
        }
      }

      paths = nextPaths;
    }
  }

  let sides: Path[] = [];

  for (let i = 0; i < corners.length; i++) {
    for (let j = i + 1; j < corners.length; j++) {
      let path = findPath(corners[i]!, corners[j]!);
      if (sides.length === 0 || path.length < sides[0]!.length) sides = [path];
      else if (path.length === sides[0]!.length) sides.push(path);
    }
  }

  function getMidpoint(path: Path): string {
    return path[(path.length - 1) / 2]!;
  }

  let thisSide = sides[0]!;
  let oppositeSide = sides.slice(1).find(side => side.every(light => !thisSide.includes(light)))!;
  let midline = findPath(getMidpoint(thisSide), getMidpoint(oppositeSide));
  return getMidpoint(midline);
}

// == PART 2 ==

function part2(input: string, lightOnePos: [number, number] = [47, 30], lightTwoPos: [number, number] = [29, 59], wantedLight: string = "2026"): string {
  let connections = input
    .split("\n")
    .map(line => line.split(/\D/) as [string, string, ...string[]])
    .reduce<Record<string, string[]>>((acc, [from, ...tos]) => {
      if (!acc[from]) acc[from] = [];
      for (let to of tos) {
        if (!acc[to]) acc[to] = [];
        acc[from].push(to);
        acc[to].push(from);
      }
      return acc;
    }, {});

  let corner = Object.entries(connections).find(([, connections]) => connections.length === 2)![0];

  let grid: string[][] = [];

  outer: for (let row = 0;; row++) {
    let thisRow: string[] = [];

    for (let col = 0;; col++) {
      let lightTwoUp = grid.at(-2)?.[col];
      let rowOneUp = grid.at(-1);
      let lightOneUp = rowOneUp?.[col];
      let lightOneLeft = thisRow.at(-1);
      let lightTwoLeft = thisRow.at(-2);

      if (row === 0 && col === 0) {
        thisRow.push(corner);
      } else if (row === 0) {
        let nextLight = connections[lightOneLeft!]!.find(l => !thisRow.includes(l) && l !== lightTwoLeft && connections[l]!.length < 4)!;
        thisRow.push(nextLight);
        if (connections[nextLight]!.length === 2) break;
      } else if (!lightOneUp) {
        break;
      } else {
        let nextLight = connections[lightOneUp]!.find(l => !rowOneUp!.includes(l) && l !== lightTwoUp);
        if (nextLight) thisRow.push(nextLight);
        else break outer;
      }
    }

    grid.push(thisRow);
  }

  function getGridPos(light: string): [number, number] {
    let row = grid.findIndex(row => row.includes(light));
    return [row, grid[row]!.indexOf(light)];
  }

  while (true) {
    let lightOneGridPos = getGridPos("1");
    let lightTwoGridPos = getGridPos("2");

    if (Math.abs(lightOnePos[0] - lightTwoPos[0]) !== Math.abs(lightOneGridPos[0] - lightTwoGridPos[0])) {
      grid = grid[0]!.map((_, colIndex) => grid.map(row => row[colIndex]!));
      continue;
    }

    if (Math.sign(lightOnePos[0] - lightTwoPos[0]) !== Math.sign(lightOneGridPos[0] - lightTwoGridPos[0])) {
      grid = grid.toReversed();
      continue;
    }

    if (Math.sign(lightOnePos[1] - lightTwoPos[1]) !== Math.sign(lightOneGridPos[1] - lightTwoGridPos[1])) {
      grid = grid.map(row => row.toReversed());
      continue;
    }

    let wantedLightGridPos = getGridPos(wantedLight);

    return [
      lightOnePos[0] + wantedLightGridPos[0] - lightOneGridPos[0],
      lightOnePos[1] + wantedLightGridPos[1] - lightOneGridPos[1],
    ].join(",");
  }
}

// == ASSERTS ==

console.assert(part1(`\
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`) === "6");

console.assert(part2(`\
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`, [11,20], [10,22], "7") === "12,22");
