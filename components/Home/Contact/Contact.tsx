import React from 'react'

const Contact = () => {
  return (
    <div className='py-20'>
      <div>
        <h1 className="text-red-500 dark:text-red-300 font-medium text-center">
          Contact Us
        </h1>
        <h1 className="text-center text-3xl md:text-4xl lg:text-5xl text-gray-900 dark:text-gray-100
          mt-4 font-bold tracking-wider">
          Join Our Workplaces Around The World
        </h1>
      </div>

      <div className='w-[90%] md:w-[80%] lg:w-[70%] mx-auto'>

        <div
          data-aos="zoom-in"
          data-aos-anchor-placement="top-center"
          data-aos-delay="0"
          className="mt-16 w-full rounded-3xl overflow-hidden border border-gray-200
            dark:border-gray-700 shadow-md"
          style={{ height: "450px" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-73.9826!3d40.7484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b30eac9f%3A0xaca05ca48ab3f28e!2s123%20Madison%20Ave%2C%20New%20York%2C%20NY%2010016%2C%20USA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Veltris Office Location"
          />
        </div>

        <div className='mt-16'>
          <h1 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>
            Send Message
          </h1>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8'>
            <input
              type="email"
              placeholder="Your email"
              className='border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-800
                dark:text-gray-100 dark:placeholder-gray-400
                px-4 outline-none rounded-2xl py-3'
            />
            <input
              type="text"
              placeholder="Phone number"
              className='border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-800
                dark:text-gray-100 dark:placeholder-gray-400
                px-4 outline-none rounded-2xl py-3'
            />
            <input
              type="text"
              placeholder="Website"
              className='border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-800
                dark:text-gray-100 dark:placeholder-gray-400
                px-4 outline-none rounded-2xl py-3'
            />
          </div>
          <textarea
            rows={9}
            placeholder="Your Message"
            className="mt-10 w-full border-2 outline-none border-gray-200 dark:border-gray-700
              dark:bg-gray-800 dark:text-gray-100 dark:placeholder-gray-400
              px-4 py-3 rounded-lg"
          />
          <button className='mt-10 text-white rounded-full px-14 py-4 cursor-pointer
            bg-pink-600 hover:bg-pink-700 transition-all duration-200'>
            Submit now
          </button>
        </div>

      </div>
    </div>
  )
}

export default Contact