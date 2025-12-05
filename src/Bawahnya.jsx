import tombolkiri from './assets/Btn-left.svg'
import tombolkanan from './assets/Btn-right.svg'
export default function Bawahnya(){
    return(
        <section className='py-20'>
            <div className="flex justify-around w-full">
                <div>
                    <div className='w-14 border-[3px] border-purple-800'></div>
                    <h1 className="text-3xl">Meet the People <br /><span className="font-bold">We are Working With</span></h1>
                </div>
                <div className='flex items-center'>
                    <a href=""><img className='border-2 border-purple-800 p-2 rounded-full m-2' src={tombolkanan} alt="" /></a>
                    <a href=""><img className='p-2 rounded-full bg-purple-800 m-2' src={tombolkiri} alt="" /></a>
                </div>
            </div>
        </section>
    )
}