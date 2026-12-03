// == PART 1 ==

function part1(input: string): number {
  let grid = input.split("\n").map(line => [...line]);
  let count = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid.length; col++) {
      if (grid[row]![col] !== "#") continue;

      for (let size = 1; size < grid.length - Math.max(row, col); size++) {
        if (
          grid[row]![col + size] === "#" &&
          grid[row + size]![col + size] === "#" &&
          grid[row + size]![col] === "#"
        ) {
          count++;
        }
      }
    }
  }

  return count;
}

// == PART 2 ==

function part2(input: string): number {
  let grid = input.split("\n").map(line => [...line]);
  let count = 0;

  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid.length; col++) {
      if (grid[row]![col] !== "#") continue;

      for (let size = 1; size < grid.length - Math.max(row, col); size++) {
        for (let pitch = 0; pitch < grid.length - row - size && pitch <= col; pitch++) {
          if (
            grid[row + pitch]![col + size] === "#" &&
            grid[row + size + pitch]![col + size - pitch] === "#" &&
            grid[row + size]![col - pitch] === "#"
          ) {
            count++;
          }
        }
      }
    }
  }

  return count;
}

// == ASSERTS ==

console.assert(part1(`\
#...#
.....
.....
.....
#...#`) === 1);
console.assert(part1(`\
.#..#
.....
.....
.#..#
.....`) === 1);
console.assert(part1(`\
.....
.....
.##..
.##..
.....`) === 1);
console.assert(part1(`\
#.###
.##.#
##.##
.#.#.
.##.#`) === 1);
console.assert(part1(`\
#..#
.##.
.##.
#..#`) === 2);
console.assert(part1(`\
#...#
.....
..#.#
.....
#.#.#`) === 2);
console.assert(part1(`\
#...#..
.......
..#...#
.......
#...#..
.......
..#...#`) === 2);
console.assert(part1(`\
.##..
.##.#
.....
#.##.
..##.`) === 2);
console.assert(part1(`\
#.#.#
.....
#.#.#
.....
#.#.#`) === 5);
console.assert(part1(`\
#####
#####
#####
#####
#####`) === 30);

console.assert(part2(`\
#...#
.....
.....
.....
#...#`) === 1);
console.assert(part2(`\
.#...
....#
.....
#....
...#.`) === 1);
console.assert(part2(`\
..#..
.....
#...#
.....
..#..`) === 1);
console.assert(part2(`\
....#..
.......
#......
.......
......#
.......
..#....`) === 1);
console.assert(part2(`\
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`) === 6);
console.assert(part2(`\
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`) === 6);
console.assert(part2(`\
#.###
.##.#
##.##
.#.#.
.##.#`) === 5);
console.assert(part2(`\
#######
#######
#######
#######
#######
#######
#######`) === 196);
