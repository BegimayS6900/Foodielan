

import comment from '../../assets/comment.svg'
import like from '../../assets/like.svg'
import messanger from '../../assets/messanger.svg'
import save from '../../assets/save.svg'
import Button from '../UI/Button/Button'
import styles from './Instagram.module.css'


const posts = [
    "https://i.pinimg.com/736x/b0/30/50/b030509acf3bfe1db2c5e70b1d2757e1.jpg",
    "https://i.pinimg.com/originals/3d/8b/6e/3d8b6ea09d28baa26031c52eaadf2ff0.png",
    "https://image.winudf.com/v2/image1/aGVhbHRoeXRpcHMuY29uc2Vqb3NzYWx1ZGFibGVzeWVmaWNhY2VzLmRpY2Fzc2F1ZGF2ZWlzX3NjcmVlbl8yXzE1NDUwMTMzMjVfMDgx/screen-2.jpg?fakeurl=1&type=.jpg",
    "https://i.pinimg.com/736x/97/f4/ed/97f4ed854dc17a0457388671dddf4783.jpg"
]

const Instagram = () => {
    return (
        <div className={styles.text}>
            <h2>Check out @foodieland on Instagram</h2>
            <p style={{
                width: "840px",
                margin: "auto",
                textAlign: "center"
            }}>Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim</p>
            <div className={styles.cards}>
                {posts.map(el => (
                <div className={styles.Instagram}>

                    <div className={styles.top}>
                        <img src="https://london.bridestory.com/images/c_fill,dpr_1.0,f_auto,fl_progressive,h_45,pg_1,q_80,w_45/v1/assets/bridestory-SJNgtWMoS/maristaniafira-mua.jpg" alt="" />
                        <div className={styles.cite}>
                            <h3>Foodieland.</h3>
                            <p>Tokyo, Japan</p>
                        </div>
                    </div>

                    <img style={{ objectFit: "cover" }} width={290} height={290} src={el} alt="" />

                    <div className={styles.icons}>
                        <div className={styles.like}>
                           <img src={like} alt="" />
                           <img src={comment} alt="" />
                           <img src={messanger} alt="" />
                        </div>
                        <img src={save} alt="" />
                    </div>

                    <div className={styles.love}>
                        <img src="https://lh3.googleusercontent.com/a-/ALV-UjUZdKrfG2W7l0D3iXhYqzTQGxj3iLvMbGfbXTGRvJiwFZXjiy0=w36-h36-p-rp-mo-br100" alt="" />
                        <p>Liked by craig_love and 44,686</p>
                    </div>

                    <p style={{
                        padding: "10px"
                    }}>Foodieland. The vegetables dishes need to have certain vitamin for those people</p>
                    
                </div>
                ))}
            </div>
           <div  className={styles.bb}>

            <Button text="Visit Our Instagram"/>
           </div>
        </div>
    )
}

export default Instagram