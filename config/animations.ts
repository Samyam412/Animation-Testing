export interface AnimationRoute {
  name: string;
  slug: string;
  category?: string;
}

export const animationConfig: { animationRoutes: AnimationRoute[] } = {
  animationRoutes: [
    {
      name: "Basic Fade In Animation",
      slug: "fade-in",
    },
    {
      name: "Basic Slide In Animation",
      slug: "slide-in",
    },
    {
      name: "Basic Scale In Animation",
      slug: "scale-in",
    },
  ],
};
