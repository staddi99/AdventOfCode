import { partOne, partTwo } from './code';

describe('part 1', () => {
  it('should solve sample input', () => {
    expect(partOne(true)).toBe(4268);
  });

  it('should solve own input', () => {
    expect(partOne()).toBe(22644);
  });
});

describe('part 2', () => {
  it('should solve sample input', () => {
    expect(partTwo(true)).toBe(35332647);
  });

  it('should solve own input', () => {
    expect(partTwo()).toBe(39659180);
  });
});
