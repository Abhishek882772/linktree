import Link from "next/link";
import clientPromise from "@/lib/mongodb";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const handle = (await params).handle;

  const client = await clientPromise;
  const db = client.db("linktree");
  const collection = db.collection("links");
  const item = await collection.findOne({ handle: handle });
  if(!item){
    return notFound();
  }

  return (
    <div className="flex min-h-screen bg-purple-600 justify-center items-start py-10 opacity-90">
      {item ? (
        <div className="photo flex justify-center items-center flex-col gap-4">
          <img src={item.pic} alt={item.handle} />

          <span className="font-bold">@{item.handle}</span>

          <div>
            {item.links?.map((linkItem, index) => (
              <Link href={linkItem.link} key={index}>
                <div className="py-4 px-2 bg-white rounded-md shadow-md my-2 text-center min-w-80 flex justify-center items-center">
                  {linkItem.linktext}
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-white text-xl">User not found</div>
      )}
    </div>
  );
}
