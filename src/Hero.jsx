import Heroimg from './assets/HERO-IMG.svg'
export default function Hero(){
    return(
        <section className='flex justify-around items-center'>
            <div className='w-1/3'>
                <h1 className='text-5xl'>Great <strong className='text-purple-400'>Product</strong> is <br /> <strong>built by great teams</strong></h1>
                <p className='my-10 text-gray-700'>We help build and manage a team of world-class developers to bring your vision to life</p>
                <button className='w-32 h-10 bg-blue-500 rounded-md text-xs text-white font-medium'>Lets get started!</button>
            </div>
            <img src={Heroimg} alt="" />
        </section>
    )
}