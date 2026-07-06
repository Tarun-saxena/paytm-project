export default function AppBar({username,firstName}) {
    return (
        <div className="w-full h-15 shadow-md shadow-green-200 flex justify-between items-center ">
            <div className="px-2 text-xl ">
                   PayTM App
            </div>
            <div className="flex">
                <div className="pr-3 h-full"> 
                     Hello,{username}
                </div>
                <div className="bg-gray-400 text-white flex justify-center items-center rounded-full w-7 h-7 mr-3">
                     {firstName[0].toUpperCase()}
                </div>
            </div>

        </div>
    );
}