import Link from "next/link";

export default function Header(){
    return(
        <header className="header">
         <div className="header_left">
           <div className="eff">
             <Link href='/' className="header_logo">
            VibeRoom
            </Link>
           </div>
           
            <Link href='/video' className="lnk_1">
            video
            </Link>
         </div>

         <div className="header_rigth">
            
         </div>
        </header>
    )
}