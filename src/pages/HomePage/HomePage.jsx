import { useState } from "react"
import Categories from "../../component/Categories/Categories"
import Chef from "../../component/Chef/Chef"
import HomeBanner from "../../component/HomeBanner/HomeBanner"
import Recipes from "../../component/Recipes/Recipes"
import "./HomePage.module.css"
//  shift + alt  + o

const posts = [
  "https://i.pinimg.com/736x/b0/30/50/b030509acf3bfe1db2c5e70b1d2757e1.jpg",
  "https://i.pinimg.com/originals/3d/8b/6e/3d8b6ea09d28baa26031c52eaadf2ff0.png",
  "https://image.winudf.com/v2/image1/aGVhbHRoeXRpcHMuY29uc2Vqb3NzYWx1ZGFibGVzeWVmaWNhY2VzLmRpY2Fzc2F1ZGF2ZWlzX3NjcmVlbl8yXzE1NDUwMTMzMjVfMDgx/screen-2.jpg?fakeurl=1&type=.jpg",
  "https://i.pinimg.com/736x/97/f4/ed/97f4ed854dc17a0457388671dddf4783.jpg"
]

const HomePage = () => {
  const [category, setCategory] = useState("Beef")

  return (
    <div>
      <section className="container">
        <HomeBanner />
      </section>
      <section className="container">
        <Categories setCategory={setCategory} />
      </section>
      <section className="container">
        <Recipes category={category} />
      </section>
      <section>
        <Chef />
      </section>

      <section>

        <div style={{
          display: "flex",
          gap: "40px"
        }}>
          {posts.map(el => (
            <div>
              <img src="https://london.bridestory.com/images/c_fill,dpr_1.0,f_auto,fl_progressive,h_45,pg_1,q_80,w_45/v1/assets/bridestory-SJNgtWMoS/maristaniafira-mua.jpg" alt="" />
              <h3>Foodieland.</h3>
              <img style={{ objectFit: "cover" }} width={290} height={290} src={el} alt="" />
            </div>
          ))}
        </div>



      </section>
    </div>
  )
}

export default HomePage