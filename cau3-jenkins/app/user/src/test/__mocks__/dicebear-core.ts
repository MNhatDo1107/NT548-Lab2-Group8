// Stub cho @dicebear/core (thu vien chi phat hanh ESM, Jest 27 khong nap duoc).
export const createAvatar = (_style: unknown, options?: { seed?: string }) => ({
  toString: (): string => `<svg xmlns="http://www.w3.org/2000/svg" data-seed="${options?.seed ?? ''}"></svg>`,
});
