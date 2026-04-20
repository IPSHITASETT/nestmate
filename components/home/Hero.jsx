import React from 'react'
import { playfair, dancing } from "@/app/fonts/fonts";
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative w-full h-[40vh] md:h-[60vh] lg:h-[80vh] -mt-24">
      <Image
        src='/hero.jpg'
        alt='Hero Image'
        layout='fill'
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50"></div>

      <div className='absolute inset-0 flex flex-col justify-center leading-[1.2] ml-8 md:ml-12'>
        <h1 className={`${playfair.className} text-white text-3xl md:text-6xl lg:text-8xl font-bold `}>
          Expanding <br /> <span className="italic font-light">Horizons</span>
        </h1>
        <div className={` ${playfair.className} text-white mt-4 max-w-sm md:max-w-xl text-[12px] md:text-[16px] lg:text-[18px]`}>Discover places that go beyond maps. <br />
          Step into experiences that redefine the way you see the world.</div>
      </div>


    </section>
  )
}

export default Hero
