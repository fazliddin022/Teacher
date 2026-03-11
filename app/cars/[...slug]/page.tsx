
const CarsInfo = async ({params}:{params:{slug:string[]}}) => {
    const {slug} = await params
    return (
    <div>{slug[0]}</div>
  )
}

export default CarsInfo