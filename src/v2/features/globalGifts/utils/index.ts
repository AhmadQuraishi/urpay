export const parseImages = (images?: string | string[] | null): string[] => {
  if (!images) {
    return [];
  }
  let list: unknown[];
  if (Array.isArray(images)) {
    list = images;
  } else {
    try {
      const parsed = JSON.parse(images);
      list = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      list = [images];
    }
  }
  return list
    .map((image) => String(image ?? '').trim())
    .filter((image) => image.length > 0);
};
