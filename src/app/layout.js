import Header from "../components/Header";
import Footer from "../components/Footer";
import "./globals.css";
import ReduxProvider from "@/redux/Providers";
import { ProductProvider } from "@/context/Product";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <ReduxProvider>
          <ProductProvider>
            <Header />
            <main className="flex-grow">{children}</main>
            <Footer />
          </ProductProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}