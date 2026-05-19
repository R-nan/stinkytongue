const modules = import.meta.glob(
  "/src/assets/images/**/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  },
);

export function getGallery(name: string) {
  return Object.entries(modules)
    .filter(([path]) => path.includes(`${name}/`))
    .map(([, src]) => src);
}
