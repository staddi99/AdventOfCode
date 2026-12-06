import { partOne, partTwo } from './code';

describe('part 1', () => {
  it('should solve sample input', () => {
    expect(partOne(true)).toBe(16);
  });

  it('should solve own input', () => {
    expect(partOne()).toBe(3485);
  });
});

describe('part 2', () => {
  it('should solve sample input', () => {
    expect(partTwo(true)).toBe(25);
  });

  it('should solve own input', () => {
    expect(partTwo()).toBe(6013);
  });
});
