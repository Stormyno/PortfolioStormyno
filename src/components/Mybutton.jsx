
function Button({value,click}){
    return(
    <>
        <button className="aspect-[10/3] mt-12 w-[50%] bg-black font-bold text-white rounded-full text-[140%] cursor-pointer" onClick={click}>{value}</button>
    </>)
}

export default Button;