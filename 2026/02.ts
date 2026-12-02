// == PART 1 ==

const PATTERN = "roygbv";

function part1(input: string): number {
  let groups = ("r" + input)
    .matchAll(/r?o?y?g?b?v?/g)
    .toArray()
    .flat()
    .filter(Boolean);

  return (groups.length - 1) * PATTERN.length + PATTERN.indexOf(groups.at(-1)!.at(-1)!);
}

// == PART 2 ==

function part2(input: string): number {
  return part1([...input]
    .toSorted((waypointA, waypointB) => (PATTERN.indexOf(waypointB) || 6) - (PATTERN.indexOf(waypointA) || 6))
    .join("")
  );
}

// == ASSERTS ==

console.assert(part1(`obbvb`) === 16);
console.assert(part1(`roygbv`) === 11);
console.assert(part1(`vbgyor`) === 30);
console.assert(part1(`vvvvvv`) === 35);

console.assert(part2(`rybryb`) === 32);
console.assert(part2(`vrvbvg`) === 33);
console.assert(part2(`groovyyoyo`) === 55);
console.assert(part2(`roygbvroygbvroygbv`) === 103);
