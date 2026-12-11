// == PART 1 ==

function part1(input: string): number {
  return input
    .split("\n")
    .map(line => line.match(/^acc = (?:acc|(-?\d+)) [+-] (?:acc|(-?\d+))(?: if acc ([<>]) (-?\d+))?$/)!)
    .map(([, minuend, addend, condition, boundary]) => ({minuend: Number(minuend), addend: Number(addend), condition, boundary: Number(boundary)}))
    .reduce((acc, {minuend, addend, condition, boundary}) => {
      if (!condition || (condition === "<" ? (acc < boundary) : (acc > boundary))) {
        if (minuend) return minuend - acc;
        else return acc + addend;
      }
      return acc;
    }, 2026);
}

// == PART 2 ==

function part2(input: string): number {
  return input
    .split("\n")
    .map(line => line.match(/^acc = (?:acc|(-?\d+)) [+-] (?:acc|(-?\d+))(?: if acc ([<>]) (-?\d+))?$/)!)
    .map(([, minuend, addend, condition, boundary]) => ({minuend: Number(minuend), addend: Number(addend), condition, boundary: Number(boundary)}))
    .reduceRight<[number, number][]>((accRanges, {minuend, addend, condition, boundary}) => {
      let newRanges: [number, number][] = [];

      for (let [oldFrom, oldTo] of accRanges) {
        let newStart = minuend ? minuend - oldTo : oldFrom - addend;
        let newEnd = minuend ? minuend - oldFrom : oldTo - addend;

        if (condition === "<") {
          if (boundary <= oldTo) newRanges.push([Math.max(boundary, oldFrom), oldTo]);
          if (boundary > newStart) newRanges.push([newStart, Math.min(boundary - 1, newEnd)]);
        } else if (condition === ">") {
          if (boundary >= oldFrom) newRanges.push([oldFrom, Math.min(boundary, oldTo)]);
          if (boundary < newEnd) newRanges.push([Math.max(boundary + 1, newStart), newEnd]);
        } else {
          newRanges.push([newStart, newEnd]);
        }
      }

      return newRanges
        .toSorted(([fromA, toA], [fromB, toB]) => fromA - fromB || toA - toB)
        .reduce<[number, number][]>((ranges, nextRange) => {
          if (ranges.length === 0) return [nextRange];

          let prevRange = ranges.at(-1)!;
          if (prevRange[1] < nextRange[0] - 1) ranges.push(nextRange);
          else if (prevRange[1] < nextRange[1]) prevRange[1] = nextRange[1];

          return ranges;
        }, []);
    }, [[2026, 2026]])
    .reduce((count, [start, end]) => count - start + end + 1, 0);
}

// == ASSERTS ==

console.assert(part1(`\
acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`) === 3545);

console.assert(part2(`\
acc = acc + 48 if acc < 460
acc = 1538 - acc
acc = 2109 - acc if acc > 1055
acc = acc + 513
acc = acc + -8 if acc > 1554
acc = 3937 - acc
acc = 4773 - acc if acc > 2385
acc = acc + 1 if acc > 2380
acc = 4765 - acc if acc < 2382
acc = acc + -1 if acc < 2384
acc = 4769 - acc if acc < 2385
acc = acc + -359`) === 40);
