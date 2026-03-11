import { users } from "../page";

const SingleUser = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  const singleData = users.find((item) => item.id == Number(id));
  return (
    <div className="p-5">
      <div className="w-75 p-5 border border-black rounded-2xl">
        <strong>#{singleData?.id}</strong>
        <h2>
          {singleData?.firstname} - {singleData?.lastname} - {singleData?.age}{" "}
          yosh
        </h2>
      </div>
    </div>
  );
};

export default SingleUser;
