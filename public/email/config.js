// Logo/theme sets for /email (up to 4). They appear as buttons under the email box on the sign-in screen.
// To use your own logos: drop files into public/email/logos/ (any PNG/SVG/JPG) and point the paths below at them.
// Delete a set's entry to remove its button; with only one set the buttons are hidden.
window.EMAIL_CONFIG = {
  sets: [
    {
      name: "Set 1",
      school: "", // leave empty to derive from the email domain
      accent: "#0f6cbd", // top bar / buttons colour
      banner: "/email/logos/set1-banner.png", // 280x60, shown above "Sign in"
      square: "/email/logos/set1-square.png", // 240x240, shown on the profile card
      background: "/email/logos/set1-background.svg", // 1920x1080, behind the sign-in box
    },
    {
      name: "Set 2",
      school: "", // leave empty to derive from the email domain
      accent: "#7a1f2b", // top bar / buttons colour
      banner: "/email/logos/set2-banner.png", // 280x60, shown above "Sign in"
      square: "/email/logos/set2-square.png", // 240x240, shown on the profile card
      background: "/email/logos/set2-background.svg", // 1920x1080, behind the sign-in box
    },
    {
      name: "Set 3",
      school: "", // leave empty to derive from the email domain
      accent: "#1b6b3a", // top bar / buttons colour
      banner: "/email/logos/set3-banner.png", // 280x60, shown above "Sign in"
      square: "/email/logos/set3-square.png", // 240x240, shown on the profile card
      background: "/email/logos/set3-background.svg", // 1920x1080, behind the sign-in box
    },
    {
      name: "Set 4",
      school: "", // leave empty to derive from the email domain
      accent: "#5b3f9a", // top bar / buttons colour
      banner: "/email/logos/set4-banner.png", // 280x60, shown above "Sign in"
      square: "/email/logos/set4-square.png", // 240x240, shown on the profile card
      background: "/email/logos/set4-background.svg", // 1920x1080, behind the sign-in box
    },
  ],
};
