import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT'} text2={'US'} />
      </div>

      <div className="my-10 flex flex-row md:flex-row gap-16">
        <img src={assets.about_img} className='w-1/2 md:max-w-[450] ' alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse ipsum nam rerum necessitatibus Lorem ipsum dolor sit amet consectetur adipisicing elit. Illo, tempora. Quaerat facilis aliquid earum nesciunt error asperiores, odio aperiam? deserunt ex illum sed placeat aperiam voluptatibus!</p>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cum repellat, blanditiis quisquam eius illo corporis maiores sint iusto quo Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima impedit dicta eos doloremque delectus! Qui sint distinctio explicabo. Quo. accusamus molestiae odit sit aut ducimus?</p>
          <b className='text-gray-800' >Our Mission</b>
          <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquam distinctio ut culpa dicta tempore! Repudiandae deleniti dolorum voluptatum quaerat ducimus voluptatibus sapiente pariatur impedit officia!</p>
        </div>
      </div>
      <div className="text-4xl py-4 ">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurence:</b>
          <p className='text-gray-600' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores eaque ab facilis quam maxime pariatur aspernatur sapiente fugiat cum. Asperiores tempora iste dolore cumque aliquam aspernatur nam architecto eos.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p className='text-gray-600' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores eaque ab facilis quam maxime pariatur aspernatur sapiente fugiat cum. Asperiores tempora iste dolore cumque aliquam aspernatur nam architecto eos.</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600' >Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores eaque ab facilis quam maxime pariatur aspernatur sapiente fugiat cum. Asperiores tempora iste dolore cumque aliquam aspernatur nam architecto eos.</p>
        </div>
      </div>
      <NewsletterBox />
    </div>
  )
}

export default About