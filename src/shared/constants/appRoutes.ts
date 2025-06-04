export const ROUTES = {
  auth: {
    ui: {
      signIn: "/sign-in",
      signUp: "/sign-up",
    },
  },
  home: {
    ui: {
      root: "/",
    },
  },
  participants: {
    ui: {
      root: "/participants",
      participant: (id: string) => `/participants/${id}`,
    },
  },
  trainingWords: {
    ui: {
      root: "/training-words",
    },
  },
  trainingGames: {
    ui: {
      root: "/training-games",
    },
  },
  error: {
    ui: {
      notFound: "/not-found",
    },
  },
};
