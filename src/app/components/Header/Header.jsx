"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header(){
const [openModal, setOpenModal] = useState(false)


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
          <ul className="lst">
            <Link href='/about' className="lnk_2">
            about
            </Link>

            <Link href='/check' className="lnk_2">
            check
            </Link>

            <Link href='/privacy' className="lnk_2">
            privacy
            </Link>
          </ul>
            
         <div className="header_menu">
            <ul className={`header_lists ${openModal ?'active':''}`}>
             <li className="header_lm">
                <Link href="/" className="lnk_gp">
                home
                </Link>
              </li>
               
              <li className="header_lm">
                <Link href="/about" className="lnk_gp">
                about
                </Link>
              </li>

              <li className="header_lm">
                <Link href="/check" className="lnk_gp">
                check
                </Link>
              </li>

              <li className="header_lm">
                <Link href="/privacy" className="lnk_gp">
                privacy
                </Link>
              </li>

              <li className="close" onClick={() => setOpenModal(false)}>
                close
              </li>
            </ul>

            <div className="btn_br" onClick={() => setOpenModal(!openModal)}>
                <img src="./icons/menu.png" alt="menu" />
            </div>
         </div>
         </div>
        </header>
    )
}