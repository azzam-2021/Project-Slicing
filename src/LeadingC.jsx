import imgvideo from './assets/Abou-us-Video.svg'
import arrow from './assets/Btn-right.svg'
export default function LeadingC(){
    return(
        <section className='flex justify-evenly items-center py-20'>
            <div className='flex justify-evenly items-center'>
                <div className='w-1/3'>
                <div className='w-20 border-[3px] border-purple-800'></div>
                    <h1 className='text-3xl'>Leading companies trust us <span className='font-bold'><br />to develop software</span></h1>
                    <p className='text-gray-700 text-sm my-10'>
                        We add development capacity to tech teams. Our value isn’t limited to building teams but is equally distributed across the project lifecycle. We are a custom software development company that guarantees the successful delivery of your project.
                    </p>
                    <a className='text-purple-900 text-sm font-medium flex' href="">See more information <img className='rotate-180 mx-2 w-5' src={arrow} alt="" /></a>
                </div>
                <img className='w-1/4' src={imgvideo} alt="" />
            </div>
        </section>
    )
}