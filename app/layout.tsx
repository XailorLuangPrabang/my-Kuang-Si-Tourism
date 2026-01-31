// // app/layout.js
// import Navbar from "@/components/Navbar";
// import Footer from "/components/Footer";
// import "./globals.css";

// export default function RootLayout({ children }) {
//   return (
//     <html>
//       <body>
//         <Navbar />
//         {children}
//         <Footer />
//       </body>
//     </html>
//   );
// }
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({children,}: {children: ReactNode; }) {
  return (
    <html>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
