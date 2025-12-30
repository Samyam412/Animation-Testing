export interface AnimationRoute {
  name: string;
  slug: string;
  category?: string;
}

export const animationConfig: { animationRoutes: AnimationRoute[] } = {
  animationRoutes: [
    {
      name: "Basic Motion Animations",
      slug: "motion-animations",
    },
    {
      name: "Hover Effects",
      slug: "hover-effects",
    },
    { name: "3D-model", slug: "3d-model" },
    { name: "Satalite Map", slug: "satalite-map" },
  ],
};
