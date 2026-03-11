import { UserType } from "@/@types"
import Link from "next/link"

export const users:UserType[] = [
    {id:1, firstname:"Komila", lastname:"Mahmatazimova", age:20},
    {id:2, firstname:"Kamola", lastname:"Azizova", age:22},
    {id:3, firstname:"Karima", lastname:"Malakova", age:32},
    {id:4, firstname:"Karomat", lastname:"Berdiyeva", age:24},
]
const Users = () => {
  return (
    <div className="p-5 flex justify-center flex-wrap gap-5">
        {users.map(item => (
            <Link href={`/users/${item.id}`} key={item.id} className="w-75 p-5 border border-black rounded-2xl">
                <strong>#{item.id}</strong>
                <h2>{item.firstname} - {item.lastname} - {item.age} yosh</h2>
            </Link>
        ))}
    </div>
  )
}

export default Users