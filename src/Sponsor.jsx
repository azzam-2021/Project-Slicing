import logo5 from './assets/logo5.svg'
import logo6 from './assets/Logo-6.svg'
import logo7 from './assets/Logo-7.svg'
import logo8 from './assets/logo8.svg'
import logo9 from './assets/Logo-9.svg'
export default function Sponsor(){
    return(
        <>
            <section className='w-full flex overflow-x-auto gap-10 px-10 py-5 bg-blue-50 hide-scrollbar'>
                <img className='min-w-40' src={logo5} alt="" />
                <img className='min-w-40' src={logo6} alt="" />
                <img className='min-w-40' src={logo7} alt="" />
                <img className='min-w-20' src={logo8} alt="" />
                <img className='min-w-40' src={logo9} alt="" />
                <img className='min-w-40' src={logo5} alt="" />
                <img className='min-w-40' src={logo6} alt="" />
                <img className='min-w-40' src={logo7} alt="" />
                <img className='min-w-20' src={logo8} alt="" />
                <img className='min-w-40' src={logo9} alt="" />
            </section>
        </>
    )
}