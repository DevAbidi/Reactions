import { Link } from "react-router-dom";
import TestimonialSlider from "../components/TestimonialSlider";
import BlogSlider from "../components/BlogSlider";
import ServicesHorizontal from "../components/ServicesHorizontal";


function Home() {
  return <>
    <section className="Main_banner">
      <div className="container mx-auto">
        <div className="row">
          <div className="col_1">
            <h1 className="font-bricolage text-primary text-3xl font-black mb-2">Hello Bricolage</h1>
<p className="font-dmSans text-secondary font-semibold mb-2">This is DM Sans</p>

            <h1 className="banner_head head_1">
              Syed Faizan Hussain Abidi
            </h1>
            <p className="body_txt">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </p>
           <Link to="/contact" className="theme_btn">Let's Connect</Link>
          </div>
        </div>
      </div>
    </section>
    <section className="about_us">
      <div className="container mx-auto">
        <div className="row items-center">
          <div className="col_2">
              <img src="/about_us.jpg" alt="" className="wd_full" />
          </div>
          <div className="col_2">
              <h2 className="head_2">
                Where does it come from?
              </h2>
              <p className="body_txt">
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.


              </p>
          </div>
        </div>
      </div>
    </section>
          <ServicesHorizontal />
<section>
    <TestimonialSlider/>

</section>
<section>
          <BlogSlider />

</section>

  </>;
}
export default Home;