import Link from "next/link"
import { ReactNode } from "react"

const AuthLayOut = ({children}:{children:ReactNode}) => {
  return (
    <div>
        <div className="text-center p-5 ">
        <h2 className="font-bold text-[25px]">Welcome to Auth</h2>
        <div className="flex items-center justify-center gap-5">
            <Link href={"/auth/login"}>Login</Link>
            <Link href={"/auth/register"}>Register</Link>
        </div>
    </div>
    {children}
    </div>
  )
}

export default AuthLayOut