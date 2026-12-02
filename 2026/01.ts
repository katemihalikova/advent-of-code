// == PART 1 ==

function part1(input: string): number {
  return Object.entries(
    input
      .split("\n")
      .reduce<Record<string, number>>((acc, id) => ({...acc, [id]: (acc[id] ?? 0) + 1}), {})
  )
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 3)
    .reduce((acc, [id]) => acc * Number(id), 1);
}

// == PART 2 ==

function part2(input: string): number {
  return Object.entries(
    input
      .split("\n")
      .reduce<Record<string, number>>((acc, id) => ({...acc, [id]: (acc[id] ?? 0) + 1}), {})
  )
    .sort(([, countA], [, countB]) => countA - countB)
    .slice(0, 3)
    .reduce((acc, [id]) => acc * Number(id), 1);
}

// == ASSERTS ==

console.assert(part1(`\
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`) === 186276);

console.assert(part2(`\
57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`) === 193050);
