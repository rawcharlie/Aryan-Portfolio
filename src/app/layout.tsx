import "./globals.css"
import {siteConfig} from "@/config/site"
export const metadata={title:siteConfig.name,description:siteConfig.description}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className="light"><body>{children}</body></html>}