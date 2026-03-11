import Link from "next/link"

export const cars = [
  {id:1, name:"BYD Chempion", price:400000000},
  {id:2, name:"BYD Chazor", price:262000000},
  {id:3, name:"Malibu", price:375000000},
  {id:4, name:"Equinox", price:383000000},
]

const Cars = () => {
  return (
    <div className="flex p-5  justify-center gap-5 flex-wrap">
      {cars.map(item => (
        <Link href={`/cars/${item.name.toLocaleLowerCase()}`} key={item.id} className="w-75 p-5 rounded-2xl border border-black">
          <h2>{item.name} - {item.price}</h2>
        </Link>
      ))}
    </div>
  )
}

export default Cars