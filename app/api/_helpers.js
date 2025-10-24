export const isMock = () => String(process.env.USE_MOCK || '1') === '1';
