/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx}", // This line covers all your .js, .jsx, and .html files in the `src` directory and its subdirectories.
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        //  'sans': ['nunito', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        // Primary
        'primary': '#121217',

        // Secondary
        'secondary': '#D9D9D9',

        // Tertiary
        'tertiary': '#60EE58',

        // Auxiliares
        'light-green': '#45FFD2', // para gradiente
        'body': '#15151B',
        'success': '#28A745',
        'danger': '#DC3545',
        'warning': '#FFC107',
        'info': '#17A2B8',
        'dark': '#484848',
      },
    },
  },
  plugins: [],
}
