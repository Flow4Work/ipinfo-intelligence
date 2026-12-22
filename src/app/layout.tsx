import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import './globals.css';
export const metadata:Metadata={ title:'IPinfo Intelligence',description:'Independent growth marketing portfolio for IPinfo.',icons:{icon:'/brand/agent-mochi.webp'} };
export default async function Layout({children}:{children:React.ReactNode}) {
 const lang=(await cookies()).get('ipinfo-language')?.value==='ko'?'ko':'en';
 return <html data-scroll-behavior="smooth" lang={lang} data-theme="light" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('ipinfo-theme')==='dark'?'dark':'light'}catch(e){}"}}/>{children}</body></html>;
}