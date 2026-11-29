/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets:[require("nativewind/preset")],
  theme: {
    extend: {
        fontFamily: {
        PoppinsBlack: ["PoppinsBlack"],
        PoppinsExtraBold: ["PoppinsExtraBold"],
        PoppinsSemiBold: ["PoppinsSemiBold"],
        PoppinsBold: ["PoppinsBold"],
        PoppinsMedium: ["PoppinsMedium"],
        PoppinsRegular: ["PoppinsRegular"],
        PoppinsLight: ["PoppinsLight"],
        PoppinsExtraLight: ["PoppinsExtraLight"],
        PoppinsThin: ["PoppinsThin"],
      },
    },
  },
  plugins: [],
}

