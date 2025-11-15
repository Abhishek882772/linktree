import clientPromise from "@/lib/mongodb";

export async function POST(request){
    const body=await request.json();
    const client =await clientPromise;
    const db=client.db("linktree");
    const collection=db.collection("links");
    const result=await collection.insertOne(body);
    console.log(body)
    const doc=await collection.findOne({handle:body.handle})
    if(!doc){
      return Response.json({success:"true", error:false, message:"Handle already exists", result:result});
    }
    return Response.json({success:"false", error:true, message:"Link added successfully",result:null});

}
