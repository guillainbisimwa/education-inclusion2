import { useState } from "react";
import { Link } from "react-router-dom";

import switpng from "../assets/images/switch.png";
import demo1 from "../assets/images/demo/index1.jpg";
import demo2 from "../assets/images/demo/index2.jpg";
import demo3 from "../assets/images/demo/index3.jpg";
import demo4 from "../assets/images/demo/index4.jpg";
import demo5 from "../assets/images/demo/index5.jpg";
import demo6 from "../assets/images/demo/index6.jpg";
import demo7 from "../assets/images/demo/index7.jpg";
import demo8 from "../assets/images/demo/index8.jpg";
import demo9 from "../assets/images/demo/index9.jpg";
import demo10 from "../assets/images/demo/index10.jpg";
import demo11 from "../assets/images/demo/index11.jpg";
import demo12 from "../assets/images/demo/index12.jpg";
import demo13 from "../assets/images/demo/index13.jpg";
import demo14 from "../assets/images/demo/index14.jpg";
import demo15 from "../assets/images/demo/index15.jpg";
import demo16 from "../assets/images/demo/index16.jpg";
import demo17 from "../assets/images/demo/index17.jpg";

const Switcher = () => {
  const [isDemo, setDemo] = useState(false);
  return (
    <>   
      <div className={`styleswitcher-right ${isDemo ? "active" : ""}`}>
        <div id="selectLanguageDropdown" className="localizationTool"></div>
        <div className="styleswitcher-inner">
          <div className="switcher-btn-bx">
            <Link to={"#"} className="switch-btn closed menu" onClick={() => setDemo(!isDemo)}><img src={switpng} alt="" /></Link>
          </div>
          <div className="switch-demo-bx">
              <ul className="switch-demo">
                <li> <Link to="/" className="" onClick={() => setDemo(false)} > <img src={demo1} alt="demo"/> </Link></li>
                <li> <Link to="/index-2" onClick={() => setDemo(false)}>   <img src={demo2}  alt="demo" /> </Link></li>
                <li> <Link to="/index-3" onClick={() => setDemo(false)}>   <img src={demo3}  alt="demo" /> </Link></li>
                <li> <Link to="/index-4" onClick={() => setDemo(false)}>   <img src={demo4}  alt="demo" /> </Link></li>
                <li> <Link to="/index-5" onClick={() => setDemo(false)}>   <img src={demo5}  alt="demo" /> </Link></li>
                <li> <Link to="/index-6" onClick={() => setDemo(false)}>   <img src={demo6}  alt="demo" /> </Link></li>
                <li> <Link to="/index-7" onClick={() => setDemo(false)}>   <img src={demo7}  alt="demo" /> </Link></li>
                <li> <Link to="/index-8" onClick={() => setDemo(false)}>   <img src={demo8}  alt="demo" /> </Link></li>
                <li> <Link to="/index-9" onClick={() => setDemo(false)}>   <img src={demo9}  alt="demo" /> </Link></li>
                <li> <Link to="/index-10" onClick={() => setDemo(false)}>  <img src={demo10}  alt="demo" /> </Link></li>
                <li> <Link to="/index-11" onClick={() => setDemo(false)}>  <img src={demo11}  alt="demo" /> </Link></li>
                <li> <Link to="/index-12" onClick={() => setDemo(false)}>  <img src={demo12}  alt="demo" /> </Link></li>
                <li> <Link to="/index-13" onClick={() => setDemo(false)}>  <img src={demo13}  alt="demo" /> </Link></li>
                <li> <Link to="/index-14" onClick={() => setDemo(false)}>  <img src={demo14}  alt="demo" /> </Link></li>
                <li> <Link to="/index-15" onClick={() => setDemo(false)}>  <img src={demo15}  alt="demo" /> </Link></li>
                <li> <Link to="/index-16" onClick={() => setDemo(false)}>  <img src={demo16}  alt="demo" /> </Link></li>
                <li> <Link to="/index-17" onClick={() => setDemo(false)}>  <img src={demo17}  alt="demo" /> </Link></li>
              </ul>
            </div>
          </div>
        </div>
    </>
  );
};

export default Switcher;
