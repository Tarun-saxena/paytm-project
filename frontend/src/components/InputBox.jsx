export default function InputBox({ placeholder, label ,onChange,type}) {
    return (
        <div>
            <div className="font-bold text-sm ">
                {label}
            </div>
            <input type={type} onChange={onChange} placeholder={placeholder} className="border-2 text-gray-400 border-gray-400 rounded-md">
            </input>

        </div>
    )
}