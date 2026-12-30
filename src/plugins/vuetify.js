// Styles
import "@mdi/font/css/materialdesignicons.css";
import "vuetify/styles";

// Vuetify
import {
  createVuetify
} from "vuetify";
import * as components from "vuetify/components";
import * as directives from "vuetify/directives";

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: "light",
    themes: {
      light: {
        dark: false,
        colors: {
          surface: "#ffffff",
          "surface-variant": "#424242",
          "on-surface-variant": "#eeeeee",
          "on-surface": "#000000",
          "on-background": "#000000",
          error: "#e44051",
          success: "#2e1d22",
          primary: "#837c5e",
          lighterPrimary: "#c0bc97",
          lightestPrimary: "#dbd9bd",
          darkerPrimary: "#57523d",
          secondary: "#2e1d22",
          tertiary: "#fcf8e8",
          light: "#f8f8f5",
          background: "#fffcf0",
        },
      },
    },
  },
});