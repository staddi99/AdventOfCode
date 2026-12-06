import { partOne, partTwo } from './code';

describe('part 1', () => {
  it('should solve sample input', () => {
    expect(partOne(true)).toBe(186276);
  });

  it('should solve own input', () => {
    expect(partOne()).toBe(225441216);
  });
});

describe('part 2', () => {
  it('should solve sample input', () => {
    expect(partTwo(true)).toBe(193050);
  });

  it('should solve own input', () => {
    expect(partTwo()).toBe(62025920);
  });
});
