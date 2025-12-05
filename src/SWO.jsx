import dashboard from './assets/Dashboard.svg'
import code from './assets/Code.svg'
import mobile from './assets/Mobile.svg'
export default function SWO(){
    return(
        <section className='bg-blue-50 py-5'>
            <h1 className='text-center text-3xl font-bold'>Services we offers</h1>
            <div className='w-full flex gap-4 my-10 overflow-x-auto px-5 hide-scrollbar'>
                <div className='min-w-96 rounded shadow-md p-10 bg-white'>
                    <img className='border-2 border-black p-1 rounded-full' src={mobile} alt="" />
                    <h1 className='my-5'>Mobile app development</h1>
                    <h1 className='text-sm text-gray-700'>A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.</h1>
                </div>
                <div className='min-w-96 rounded shadow-md p-10 bg-white'>
                    <img className='border-2 border-black p-1 rounded-full' src={code} alt="" />
                    <h1 className='my-5'>Web Design & Development</h1>
                    <h1 className='text-sm text-gray-700'>A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.</h1>
                </div>
                <div className='min-w-96 rounded shadow-md p-10 bg-white'>
                    <img className='border-2 border-black p-1 rounded-full' src={dashboard} alt="" />
                    <h1 className='my-5'>Mobile app development</h1>
                    <h1 className='text-sm text-gray-700'>A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.</h1>
                </div>
                <div className='min-w-96 rounded shadow-md p-10 bg-white'>
                    <img className='border-2 border-black p-1 rounded-full' src={dashboard} alt="" />
                    <h1 className='my-5'>Mobile app development</h1>
                    <h1 className='text-sm text-gray-700'>A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.</h1>
                </div>
                <div className='min-w-96 rounded shadow-md p-10 bg-white'>
                    <img className='border-2 border-black p-1 rounded-full' src={dashboard} alt="" />
                    <h1 className='my-5'>Mobile app development</h1>
                    <h1 className='text-sm text-gray-700'>A Website is an extension of yourself and we can help you to express it properly. Your website is your number one marketing asset because we live in a digital age.</h1>
                </div>
            </div>
        </section>
    )
}