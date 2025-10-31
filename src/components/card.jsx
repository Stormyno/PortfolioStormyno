function Card({titre,texte}){
    return(
        <>
            <div className="flex w-full justify-center mt-4 mb-4">
                          <div className="h-auto p-4 w-7/8 border-black border-2 rounded-xl ">
                            <div>
                              <h1 className="text-md font-bold text-red-600">
                                {titre}
                              </h1>
                              <div className=" flex justify-between mt-4 font-bold">
                                <p className="">{texte}</p>
                                <p></p>
                              </div>
                            </div>
                            <div className="ml-[50%] mt-[6%]  h-9 w-30 flex justify-center items-center overflow-hidden rounded-full  border-2 border-black ">
                              <p className="text-sm font-bold">Voir Plus</p>
                            </div>
                          </div>
                        </div>
        </>
    )
}
export default Card;