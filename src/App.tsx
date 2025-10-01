import './styles/main.css';
import Header from './components/Header'
import Footer from './components/Footer';
import HeroShot from './components/HeroShot';
import TextCard from './components/TextCard';
import ProductCard from './components/ProductCard';
import SecondaryBtn from './components/SecondaryBtn';
import designImg from './img/pexels-kseniachernaya-6615908.jpg'
import ReviewCard from './components/ReviewCard';
const prodImages = [
  '/productImages/prod-1.jpg',
  '/productImages/prod-2.jpg',
  '/productImages/prod-3.jpg',
  '/productImages/prod-4.jpg',
  '/productImages/prod-5.jpg',
  '/productImages/prod-6.jpg',
  '/productImages/prod-7.jpg',
  '/productImages/prod-8.jpg',
  '/productImages/prod-9.jpg',
  '/productImages/prod-10.jpg'
];
const profImages = [
  '/profileImages/Mask group.png',
  '/profileImages/Mask group-1.png',
  '/profileImages/Mask group-2.png',
  '/profileImages/Mask group-3.png',
  '/profileImages/Mask group-4.png',
  '/profileImages/Mask group-5.png',
  '/profileImages/Mask group-6.png',
  '/profileImages/Mask group-7.png',
  '/profileImages/Mask group-8.png'
];


function App() {
  return (
    <div className="App">
      <Header />
      <main className='main-content'>
        <HeroShot />
        <div className='text-cards-wrapper main-padding'>
          <TextCard title="The Art of Cozy Minimalism" text="Minimal doesn’t have to mean cold. At Urban Nest, we blend sleek lines with plush textures to create spaces that feel both airy and inviting. Discover how the right furniture can make minimalism feel like home." />
          <TextCard title="Furniture That Tells Your Story" text="Your home should be more than a place—it should be a reflection of you. From reclaimed wood tables to hand-finished armchairs, our collections are designed to add personality and character to every room." />
          <TextCard title="Designing for Modern Living" text="City life moves fast, but your home should be your retreat. Explore multi-functional pieces, smart storage, and timeless designs that make the most of every inch—without sacrificing style." />
        </div>
        <div className='products-section main-padding'>
          <div className='products-section-top'>
            <h2>Best Sellers</h2>
            <SecondaryBtn text={'View All'} onClick={onclick} />
          </div>

          <div className='products-grid'>
            <ProductCard image={prodImages[0]} title="Modern Coffee Table" text="Give your space a rustic and modern touch of wooden centerpiece" price="200" />
            <ProductCard image={prodImages[1]} title="Barstool" text="A sleek barstool that blends comfort and contemporary design" price="120" oldPrice="150" />
            <ProductCard image={prodImages[2]} title="Gray Sofa" text="Minimalistic sofa that can find place in any apartment" price="300" oldPrice="360" />
            <ProductCard image={prodImages[3]} title="Green Armchair" text="Perfect armchair to elevate your industrial apartment" price="370" />
            <ProductCard image={prodImages[4]} title="Light Gray Sofa" text="Modern and luxurious sofa that fits perfectly in ArtDeco spaces" price="240" />
            <ProductCard image={prodImages[5]} title="Gray Armchair" text="Comfortable yet bold piece for your next reading nook" price="200" oldPrice="350" />
            <ProductCard image={prodImages[6]} title="Black Dining Table" text="A sleek, minimal dining table designed for effortless hosting and memorable gatherings" price="180" />
            <ProductCard image={prodImages[7]} title="Minimal and functional clothing rack" text="A modern clothes rack that truns organization into part of your decor" price="50" />
            <ProductCard image={prodImages[8]} title="Industrial Drawer Unit" text="A striking drawer unit that turns storage into style" price="270" />
            <ProductCard image={prodImages[9]} title="Scandinavian Credenza" text="Combining minimalism and functionality can add warmth and sophistication to any space" price="180" oldPrice="210" />
          </div>
        </div>
        <div className='design-section main-padding'>
          <div className='design-section-info'>
            <span className='design-label'>Enlighten your home</span>
            <h2>Luminous Living: Innovative Lighting Designs</h2>
            <p>Create the perfect atmosphere with lighting that adapts to your lifestyle. Whether soft and soothing or bold and dramatic, our designs turn everyday living into a luminous experience.</p>
            <SecondaryBtn text={'Shop Now'} onClick={onclick} />
          </div>
          <div className='design-section-img'>
            <img src={designImg} alt='design example' width={400} height={600} />
          </div>
        </div>
        <div className='reviews-container main-padding'>
          <div className='reviews-inner'>
            <h2>What People Think</h2>
            <div className='reviews'>
              <ReviewCard profImg={profImages[5]} profName={'Emma Johnson'} country={'United States'} review={'The sofa I purchased is both stylish and unbelievably comfortable. It has become the centerpiece of my living room.'} />
              <ReviewCard profImg={profImages[6]} profName={'Daniel Müller'} country={'Germany'} review={'Beautiful craftsmanship and thoughtful design. Every piece feels unique and timeless.'} />
              <ReviewCard profImg={profImages[2]} profName={'Sofia Rossi'} country={'Italy'} review={'I love how the furniture combines elegance with functionality. My home feels completely renewed.'} />
              <ReviewCard profImg={profImages[0]} profName={'Hiroshi Tanaka'} country={'Japan'} review={'Minimalistic yet warm — the perfect balance for my apartment. The design makes every space feel intentional.'} />
              <ReviewCard profImg={profImages[4]} profName={'Amar Singh'} country={'India'} review={'From the dining table to the chairs, everything feels high-quality and perfectly crafted. Guests always ask where it’s from.'} />
              <ReviewCard profImg={profImages[7]} profName={'Lucas Martin'} country={'France'} review={'The attention to detail is incredible. The furniture brings sophistication to my home without losing comfort.'} />
              <ReviewCard profImg={profImages[1]} profName={'Olivia Brown'} country={'Australia'} review={'The new bedroom set completely transformed the atmosphere. It’s stylish, cozy, and beautifully made.'} />
              <ReviewCard profImg={profImages[3]} profName={'Ahmed Khaled'} country={'Egypt'} review={'A wonderful mix of modern and classic design. The furniture feels durable yet elegant.'} />
              <ReviewCard profImg={profImages[8]} profName={'Isabella García'} country={'Spain'} review={'The design team helped me create a space that feels both functional and artistic. Truly beyond expectations.'} />
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
