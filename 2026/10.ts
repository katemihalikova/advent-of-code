// == TYPES ==

type Tile = {x: number, y: number};

// == PART 1 ==

function part1(input: string): number {
  return input
    .split("\n\n")
    .map(region => region
      .split("\n")
      .map(row => [...row])
    )
    .reduce((acc, region) => {
      let shelters = new Set<Tile>();
      let robots: Tile[] = [];
      let paths: Tile[] = [];

      region.forEach((row, y) => row.forEach((symbol, x) => {
        let tile: Tile = {x, y};
        if (symbol === "S") shelters.add(tile);
        if (symbol === "@") robots.push(tile);
        if (symbol !== "#") paths.push(tile);
      }));

      let isAdjacent = (robot: Tile, tiles: Tile[]) => tiles.some(tile => {
        return (
          (tile.x === robot.x + 1 && tile.y === robot.y) ||
          (tile.x === robot.x - 1 && tile.y === robot.y) ||
          (tile.x === robot.x && tile.y === robot.y + 1) ||
          (tile.x === robot.x && tile.y === robot.y - 1)
        );
      })

      return acc * robots.reduce((acc, robot) => {
        let currentTiles: Tile[] = [robot];
        let previousTiles: Tile[] = [];

        for (let step = 1;; step++) {
          [previousTiles, currentTiles] = [currentTiles, paths.filter(path => !previousTiles.includes(path) && isAdjacent(path, currentTiles))];

          if (currentTiles.some(path => shelters.has(path))) return acc + step;
        }
      }, 0);
    }, 1);
}

// == PART 2 ==

class HashSet<T> {
  #hashes = new Set<string>();
  #hashFn: (value: T) => string;

  constructor(hashFn: (value: T) => string, initialValues: T[] = []) {
    this.#hashFn = hashFn;
    for (let value of initialValues) this.add(value);
  }

  add(value: T) {
    this.#hashes.add(this.#hashFn(value));
  }

  has(value: T) {
    return this.#hashes.has(this.#hashFn(value));
  }
}

function part2(input: string): number {
  return input
    .split("\n\n")
    .map(region => region
      .split("\n")
      .map(row => [...row])
    )
    .reduce((acc, region) => {
      let shelters = new Set<Tile>();
      let robots: Tile[] = [];
      let paths: Tile[] = [];

      region.forEach((row, y) => row.forEach((symbol, x) => {
        let tile: Tile = {x, y};
        if (symbol === "S") shelters.add(tile);
        if (symbol === "@") robots.push(tile);
        if (symbol !== "#") paths.push(tile);
      }));

      let currentStates: Tile[][] = [robots];
      let visitedStates = new HashSet<Tile[]>(tiles => tiles.map(({x, y}) => `${x},${y}`).join(";"), currentStates);

      for (let step = 1;; step++) {
        let nextStates = [];

        for (let state of currentStates) {
          for (let [xDelta, yDelta] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
            let newState = state.map((robot) => paths.find(path => robot.x + xDelta === path.x && robot.y + yDelta === path.y) ?? robot);

            if (newState.every(robot => shelters.has(robot))) return acc * step;

            if (visitedStates.has(newState)) continue;
            visitedStates.add(newState);
            nextStates.push(newState);
          }
        }

        currentStates = nextStates;
      }
    }, 1);
}

// == ASSERTS ==

console.assert(part1(`\
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################`) === 28);
console.assert(part1(`\
#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################`) === 36);
console.assert(part1(`\
#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`) === 48);
console.assert(part1(`\
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`) === 48384);

console.assert(part2(`\
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################`) === 21);
console.assert(part2(`\
#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################`) === 16);
console.assert(part2(`\
#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`) === 34);
console.assert(part2(`\
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################`) === 11424);
