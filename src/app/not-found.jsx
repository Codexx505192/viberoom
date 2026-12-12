import Link from "next/link";

export default function NotFound(){
    return(
        <div className="notContainer">
            <h1 className="notFount_txt">
                404
            </h1>

            <div className="notBottom">
              <Link href='/' className="lnk_not1">
              вернуться на главную
              </Link>
            </div>
        </div>
    )
}