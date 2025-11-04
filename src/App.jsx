import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/Homepage.jsx'
import DressesPage from './pages/DressesPage.jsx'
import Header from './components/Header'
import Main from './components/Main'
import ProductCard from './components/ProductCard'
import Header2 from './components/Header2.jsx'
import Button from './components/Button.jsx'
import Services from './components/Services.jsx'
import Footer from './components/Footer.jsx'
import { BsFillGrid1X2Fill } from "react-icons/bs";
import { BsGrid3X2Gap } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io"; 

function HomePage() {
  return (
    <>
     <div className=' md:pt-14 w-full'>
      <Main Image={"./image/Main img.jpeg"} alt={"Main Image"} Name={"The Holiday Collection"} Text={" → Beat Mariah to the punch"}/>
     </div> 
      <Header2/>
      
      <div className='w-full flex flex-wrap gap-2 justify-center px-4'>
        <ProductCard Image={"./image/img1.jpeg"} alt={"dress"} name={"New"}/>
        <ProductCard Image={"./image/img2.jpeg"} alt={"dress"} name={'Shoes'}/>
        <ProductCard Image={"./image/img3.jpeg"} alt={"dress"} name={'Date Night'}/>
        <ProductCard Image={"./image/img4.jpeg"} alt={"dress"} name={'Bestsellers'}/>
      </div>
      
      <div className='pt-8'>
        <Main Image={"./image/main2.jpeg"} alt={"sec main image"} Name={"→ Shop new"}/>
      </div>

      <div className='w-full flex flex-wrap gap-2 justify-center px-4 pt-6'>
        <ProductCard Image={"./image/img5.webp"} alt={"Two-piece"} name={"Irene Cashmere Sweater & Scarf Set"} text={'N 347,000'}/>
        <ProductCard Image={"./image/img6.webp"} alt={"Two-piece"} name={'Chloe Teo Piece'} text={'N 474,400'}/>
        <ProductCard Image={"./image/img7.webp"} alt={"Two-piece"} name={'Stassie T-strap Pump'} text={'N 474,400'}/>
        <ProductCard Image={"./image/img8.webp"} alt={"Two-piece"} name={'Zahara Dress'} text={'N 522,100'}/>
      </div>

      <Button buttName={"Show More"}/>
      
      <Main Image={"./image/main3.jpeg"} alt={"third main image"}>
        Reformation <span className='italic font-light'>plus</span> Camille Rove
      </Main>

      <div className='w-full flex flex-wrap gap-2 justify-center px-4 pt-6'>
        <ProductCard Image={"./image/img9.webp"} alt={"Two-piece"} name={"Bianca Silk Dress"} text={'N 553,900'}/>
        <ProductCard Image={"./image/img10.webp"} alt={"Two-piece"} name={'Bianca Silk Dress'} text={'N 553,900'}/>
        <ProductCard Image={"./image/img11.webp"} alt={"Two-piece"} name={'Camille Shoulder Bag'} text={'N 633,500'}/>
        <ProductCard Image={"./image/img12.webp"} alt={"Two-piece"} name={'Elana Dress'} text={'N 474,400'}/>
      </div>

      <Button buttName={"Show More"}/>
    </>
  )
}

function DressesPage() {
  return (
    <div className=" text-center py-4 md:pt-20">
      <h1 className="text-[15px] md:text-xl sm:text-sm font-medium mb-2">Dresses</h1>
      <p className="text-[12px] md:text-[15px] mb-8 font-medium">Sustainable dresses. Kinda our thing.</p>

      <div className='text-sm md:text-2xl w-full flex md:gap-5 gap-1 justify-center md:mx-16 overflow-x-auto p-2 md:flex  md:overflow-visible'>
        <ProductCard Image={"./image/img17.webp"} alt={"dress"} name={"Irene Dress"}/>
        <ProductCard Image={"./image/img6.webp"} alt={"dress"} name={'Chloe Dress'} />
        <ProductCard Image={"./image/img13.webp"} alt={"dress"} name={'Stassie Dress'}/>
        <ProductCard Image={"./image/img14.jpg"} alt={"dress"} name={'Stassie Dress'}/>      
        <ProductCard Image={"./image/img15.webp"} alt={"dress"} name={'Stassie Dress'}/>
        <ProductCard Image={"./image/img16.webp"} alt={"dress"} name={'Stassie Dress'}/>
      </div>

     <div className='flex justify-between text-[12px] md:text-[16px] font-medium md:font-medium mt-14'>
      <div className='space-x-2 flex items-center '>
        <a href="#">Size</a>
        <IoIosArrowDown className='flex'/>
        <a href="#">Color</a>
        <IoIosArrowDown className='flex'/>
        <a href="#">Length</a>
        <IoIosArrowDown className='flex'/>
        <a href="#" className='hidden md:block lg:block'>Sleeve Length</a>
        <IoIosArrowDown className='hidden md:block lg:block'/>
        <a href="#" className='hidden md:block lg:block'>Fabric</a>
        <IoIosArrowDown className='hidden md:block lg:block'/>
        <a href="#">All filters</a>
        <IoIosArrowDown className='flex'/>
      </div>

      <div className='flex items-center gap-2'>
        <a href="#">Sort </a>
        <IoIosArrowDown className='flex'/>
        <BsFillGrid1X2Fill size={15} className=' hidden md:block'/>
        <BsGrid3X2Gap size={20} className='hidden md:block'/>        
      </div>
      </div>
      
      <div className='flex flex-wrap md:gap-2 gap-1 text-start'>
        <ProductCard Image={"./image/img5.webp"} alt={"dress"} name={"Irene Dress"} text={'N 347,000'}/>
        <ProductCard Image={"./image/img6.webp"} alt={"dress"} name={'Chloe Dress'} text={'N 474,400'}/>
        <ProductCard Image={"./image/img7.webp"} alt={"dress"} name={'Stassie Dress'} text={'N 474,400'}/>
        <ProductCard Image={"./image/img8.webp"} alt={"dress"} name={'Zahara Dress'} text={'N 522,100'}/>
        <ProductCard Image={"./image/img9.webp"} alt={"dress"} name={"Bianca Silk Dress"} text={'N 553,900'}/>
        <ProductCard Image={"./image/img10.webp"} alt={"dress"} name={'Bianca Silk Dress'} text={'N 553,900'}/>
        <ProductCard Image={"./image/img11.webp"} alt={"dress"} name={'Elena Dress'} text={'N 633,500'}/>
        <ProductCard Image={"./image/img12.webp"} alt={"dress"} name={'Elana Dress'} text={'N 474,400'}/>
      </div>
      
      <Button buttName={"Show More"}/>
    </div>
  )
}

function App() {
  return (
    <div className='w-full '>

      <Header/>
      
      <div className='pt-16'>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dresses" element={<DressesPage />} />
          <Route path="/dresses/all" element={<DressesPage />} />
          <Route path="/dresses/new" element={<DressesPage />} />
          <Route path="/dresses/best" element={<DressesPage />} />
          <Route path="/dresses/occasion-shop" element={<DressesPage />} />
          <Route path="/dresses/long" element={<DressesPage />} />
          <Route path="/dresses/midi" element={<DressesPage />} />
          <Route path="/dresses/short" element={<DressesPage />} />
          <Route path="/dresses/occasion" element={<DressesPage />} />
          <Route path="/dresses/fall" element={<DressesPage />} />
          <Route path="/dresses/knit" element={<DressesPage />} />
          <Route path="/dresses/silk" element={<DressesPage />} />
          <Route path="/dresses/linen" element={<DressesPage />} />
          <Route path="/dresses/white" element={<DressesPage />} />
          <Route path="/dresses/black" element={<DressesPage />} />
        </Routes>
        
        <Services/>
        <Footer/>
      </div>
    </div>
  )
}

export default App