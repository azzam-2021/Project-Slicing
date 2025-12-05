export default function Header(){
    return(
    <section className="w-full flex justify-between items-center shadow-lg px-4">
        <h1>logo</h1>
        <div>
            <ul className="flex text-gray-700">
                <li className="m-4"><a href="">About us</a></li>
                <li className="m-4"><a href="">Services</a></li>
                <li className="m-4"><a href="">Case studies</a></li>
                <li className="m-4"><a href="">Blog</a></li>
                <li className="m-4"><a href="">How it works</a></li>
                <li className="m-4"><a href="">Hire</a></li>
            </ul>
        </div>
        <button className="w-20 h-8 bg-blue-800 rounded-md text-sm text-white">Contact us</button>
    </section>
    )
}