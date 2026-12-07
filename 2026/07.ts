import { init, type RatNum } from "z3-solver";

// == PART 1 ==

function part1(input: string): string {
  let locations = input
    .split("\n")
    .map(row => row.match(/^(\w+) is (?:at (\d+),(\d+)|([-+]?\d+),([-+]?\d+) from (\w+)|between (\w+) and (\w+))$/)!)
    .reduce<Record<string, {
      posX: number,
      posY: number,
      fromId: string | undefined,
      fromDeltaX: number,
      fromDeltaY: number,
      left: string | undefined,
      right: string | undefined,
    }>>((acc, [, id, posX, posY, fromDeltaX, fromDeltaY, fromId, left, right]) => ({
      ...acc,
      [id!]: {
        posX: Number(posX),
        posY: Number(posY),
        fromId,
        fromDeltaX: Number(fromDeltaX),
        fromDeltaY: Number(fromDeltaY),
        left,
        right,
      },
    }), {});

  function getPosition(id: string): [number, number] {
    let loc = locations[id]!;

    if (!loc.posX) {
      if (loc.fromId) {
        let [fromPosX, fromPosY] = getPosition(loc.fromId);
        loc.posX = fromPosX + loc.fromDeltaX;
        loc.posY = fromPosY + loc.fromDeltaY;
      } else {
        let [leftPosX, leftPosY] = getPosition(loc.left!);
        let [rightPosX, rightPosY] = getPosition(loc.right!);
        loc.posX = (leftPosX + rightPosX) / 2;
        loc.posY = (leftPosY + rightPosY) / 2;
      }
    }

    return [loc.posX, loc.posY];
  }

  return getPosition("SHOVEL").join(",");
}

// == PART 2 ==

async function part2(input: string, wanted = "X"): Promise<string> {
  const { Context } = await init();
  const { Solver, Real } = new Context("main");
  const solver = new Solver();

  input
    .split("\n")
    .map(row => row.match(/^(\w+) is (?:at (\d+),(\d+)|([-+]?\d+),([-+]?\d+) from (\w+)|between (\w+) and (\w+))$/)!)
    .forEach(([, id, posX, posY, fromDeltaX, fromDeltaY, fromId, left, right]) => {
      if (posX) {
        solver.add(Real.const(`${id}_x`).eq(Number(posX)));
        solver.add(Real.const(`${id}_y`).eq(Number(posY)));
      } else if (fromId) {
        solver.add(Real.const(`${id}_x`).eq(Real.const(`${fromId}_x`).add(Number(fromDeltaX))));
        solver.add(Real.const(`${id}_y`).eq(Real.const(`${fromId}_y`).add(Number(fromDeltaY))));
      } else {
        solver.add(Real.const(`${id}_x`).eq(Real.const(`${left}_x`).add(Real.const(`${right}_x`)).div(2)));
        solver.add(Real.const(`${id}_y`).eq(Real.const(`${left}_y`).add(Real.const(`${right}_y`)).div(2)));
      }
    });

  await solver.check();

  const model = solver.model();

  return [
    (model.eval(Real.const(`${wanted}_x`)) as RatNum).asNumber(),
    (model.eval(Real.const(`${wanted}_y`)) as RatNum).asNumber(),
  ].join(",");
}

// == ASSERTS ==

console.assert(part1(`\
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`) === "10185,13797");

console.assert(await part2(`\
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B`, "SHOVEL") === "10185,13797");
