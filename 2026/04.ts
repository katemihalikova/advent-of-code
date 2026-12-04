// == PART 1 ==

function part1(input: string): number {
  return input
    .split("\n")
    .map(barcode => {
      outer: for (let count = 1;; count++) {
        let instructions: Record<number, string> = {};

        inner: for (let index = 0; index < barcode.length; index++) {
          if (barcode[index] === "?") continue inner;
          instructions[index % count] = instructions[index % count] ?? barcode[index]!;
          if (barcode[index] !== instructions[index % count]) continue outer;
        }

        return count;
      }
    })
    .reduce((acc, count) => acc + count, 0);
}

// == PART 2 ==

function part2(input: string): number {
  return part1(input.replaceAll("\n", ""));
}

// == ASSERTS ==

console.assert(part1(`\
rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`) === 16);

console.assert(part2(`\
rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r`) === 16);
