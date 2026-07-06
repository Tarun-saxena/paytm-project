import { Link } from "react-router-dom";

export default function BottomWarning({ label, linkText, to }) {
    return (
        <div className="py-2 text-sm flex justify-center">
            <div >{label}</div>


            <Link className="underline  pl-1 hover:text-blue-600 " to={to}>{linkText}</Link>

        </div>
    );
}