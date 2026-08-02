const unsplash = (id: string, w = 1024) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const assets = {
  logo: "/Logo.png",
  heroCommunity: unsplash("photo-1488521787991-ed7bbaae773c", 1920),
  initiativeFood: unsplash("photo-1546069901-ba9599a7e63c"),
  initiativeMedical: unsplash("photo-1576091160399-112ba8d25d1d"),
  initiativeEducation: unsplash("photo-1503676260728-1c00da094a0b"),
  initiativeDisaster: unsplash("photo-1547683906-fe5ee4978cd1"),
  story1: unsplash("photo-1581579438743-1e6493e2d2cc", 800),
  story2: unsplash("photo-1529390079861-591de354faf5", 800),
  story3: unsplash("photo-1560448204-e02f11c3d0e2", 800),
} as const;
