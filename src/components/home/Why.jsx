import React, {useState, useRef} from 'react'
import './Why.css'
function Why() {
    const cursorFollowRef = useRef(null)
    const [image, setImage] = useState(`/images/legendary.webp`)
    const [titles, setTitles] = useState([
        `Custom Website Design`,
        `E-commerce Solutions`,
        `Web Application Development`,
        `Mobile App Development`
    ])

    const handleMouseMove = (event) => {
        if (!cursorFollowRef.current) return;
        const deg = ((event.clientX - (screen.width/2))/ (screen.width/2))*35;
        const x = Math.min(event.clientX, screen.width) + 20;
        const y = event.clientY + 50;
        cursorFollowRef.current.style.transform = `translate(${x}px, ${y}px) rotate(${deg}deg)`;
    }
    const handleMouseLeave = () => {
        if (cursorFollowRef.current) {
            cursorFollowRef.current.style.transform = 'translate(0,0)';
        }
        const diff = document.querySelector(".cursor-diff");
        if (diff) diff.style.display = "block";
    }

    const handleMouseEnter = (event) => {
        const imageList = [`legendary.webp`, `bar.webp`, `genk.webp`,`phone.webp`]
        const eleId = event.target.id.replace("why-sec-","");
        eleId && setImage(`/images/${imageList[parseInt(eleId)]}`)
        const diff = document.querySelector(".cursor-diff");
        if (diff) diff.style.display = "none";
    }
    
  return (
    <div className='why' onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <h5 className="why-title">We're here for you if need</h5>
      <div className="why-section-container">
        {titles.map((e,i)=>{
            return <div className="why-section" key={i} id={`why-sec-`+i} onMouseEnter={handleMouseEnter}>
                <h3>{e}</h3>  
            </div>
        })}
      </div>
      <div className="cursor-follow" ref={cursorFollowRef} id='cursor-follow'>
        <img src={image} alt="" />
      </div>
    </div>
  )
}

export default Why
