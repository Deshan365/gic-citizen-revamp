import { Google_Sans } from "next/font/google"

/* One family for all three scripts: Google Sans covers Latin, Sinhala and Tamil. */
const googleSans = Google_Sans({
  subsets: ["latin", "sinhala", "tamil"],
  variable: "--font-google-sans",
  display: "swap",
})

export const fontClasses = `${googleSans.variable} font-sans antialiased`
