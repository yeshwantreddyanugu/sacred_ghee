export const auth = {
  setUser: (email: string) => {
    localStorage.setItem('userEmail', email);
  },

  getUser: () => {
    return localStorage.getItem('userEmail');
  },

  clearUser: () => {
    localStorage.removeItem('userEmail');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('userEmail');
  },
};
