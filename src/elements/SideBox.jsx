import { useContext, useState } from "react";
import bg from "../assets/images/background/bg1.jpg";
import pic1 from "../assets/images/gallery/pic1.jpg";
import pic2 from "../assets/images/gallery/pic2.jpg";
import pic3 from "../assets/images/gallery/pic3.jpg";
import pic4 from "../assets/images/gallery/pic4.jpg";
import pic5 from "../assets/images/gallery/pic5.jpg";
import pic6 from "../assets/images/gallery/pic6.jpg";
import pic7 from "../assets/images/gallery/pic7.jpg";
import pic8 from "../assets/images/gallery/pic8.jpg";
import { Contexct } from "../contextApi";
import LightGallery from "lightgallery/react";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

const gallery = [
  { img: pic1, left: "0", top: "0" },
  { img: pic2, left: "412", top: "0" },
  { img: pic4, left: "0", top: "339.422" },
  { img: pic3, left: "412", top: "282.188" },
  { img: pic5, left: "0", top: "628.406" },
  { img: pic7, left: "0", top: "917.39" },
  { img: pic6, left: "412", top: "861.204" },
  { img: pic8, left: "412", top: "1261.73" },
];

const SideBox = () => {
  const [isMap, setMap] = useState(false);
  const { sidebox, setSidebox } = useContext(Contexct);
  return (
    <div className={`about-sidebox ${sidebox ? "active" : ""}`}>
      <a
        href="javascript:void(0)"
        className="closebtn bg-primary"
        onClick={() => {
          setSidebox(false);
        }}
      >
        ×
      </a>
      <div className="about-section">
        <div className="contact-box">
          <div className="contact-form dzform-scroll ps">
            <form className="dzForm dezPlaceAni" method="POST" action="/">
              <h6 className="title">Contact Us</h6>
              <div className="dzFormMsg"></div>
              <input type="hidden" className="form-control" name="dzToDo" value="Contact" />
              <div className="row">
                <div className="col-sm-6">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input name="dzName" required="" type="text" className="form-control" />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-group">
                    <label>Your Email Address</label>
                    <input name="dzEmail" required="" type="text" className="form-control" />
                  </div>
                </div>
                <div className="col-sm-12">
                  <div className="form-group">
                    <label>Your Message</label>
                    <textarea name="dzMessage" rows="4" required="" className="form-control"></textarea>
                  </div>
                </div>
                <div className="col-md-12">
                  <div
                    className="g-recaptcha"
                    data-sitekey="6LefsVUUAAAAADBPsLZzsNnETChealv6PYGzv3ZN"
                    data-callback="verifyRecaptchaCallback"
                    data-expired-callback="expiredRecaptchaCallback"
                  >
                    <div style={{ width: "304px", height: "78px" }}>
                      <div>
                        <iframe
                          title="reCAPTCHA"
                          width="304"
                          height="78"
                          role="presentation"
                          name="a-e4vgp8ytvzhi"
                          frameBorder="0"
                          scrolling="no"
                          sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation allow-modals allow-popups-to-escape-sandbox allow-storage-access-by-user-activation"
                          src="https://www.google.com/recaptcha/api2/anchor?ar=1&amp;k=6LefsVUUAAAAADBPsLZzsNnETChealv6PYGzv3ZN&amp;co=aHR0cHM6Ly9mcm9zdC5kZXhpZ256b25lLmNvbTo0NDM.&amp;hl=en&amp;v=EGbODne6buzpTnWrrBprcfAY&amp;size=normal&amp;cb=fmppkccu2r94"
                        ></iframe>
                      </div>
                      <textarea
                        id="g-recaptcha-response"
                        name="g-recaptcha-response"
                        className="g-recaptcha-response"
                        style={{
                          width: "250px",
                          height: "40px",
                          border: "1px solid rgb(193, 193, 193)",
                          margin: "10px 25px",
                          padding: "0px",
                          resize: "none",
                          display: "none",
                        }}
                      ></textarea>
                    </div>
                    <iframe style={{ display: "none" }}></iframe>
                  </div>
                  <input
                    className="form-control d-none"
                    style={{ display: "none" }}
                    data-recaptcha="true"
                    required=""
                    data-error="Please complete the Captcha"
                  />
                </div>
                <div className="col-md-12">
                  <button name="submit" type="submit" value="Submit" className="site-button gradient shadow radius-md button-lg black">
                    Send Message
                  </button>
                </div>
              </div>
            </form>
            <div className={`map-box ${isMap ? "active" : ""}`}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255025.77!2d29.0!3d-2.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19c2a4283c2d1e95%3A0x4f5a8b7b8f8c8c8c!2sCyangugu%2C%20Rwanda!5e0!3m2!1sen!2s!4v1642089483219"
                className="align-self-stretch radius-sm"
                style={{ border: 0 }}
                allowfullscreen=""
              ></iframe>
            </div>
            <a
              href="javascript:void(0)"
              className="site-button map-btn"
              style={{ color: "#fff" }}
              onClick={() => {
                setMap(!isMap);
              }}
            >
              <span>View Map</span>
              <span>Close</span>
            </a>
            <div className="ps__rail-x" style={{ left: 0, bottom: 0 }}>
              <div className="ps__thumb-x" tabIndex="0" style={{ left: 0, width: 0 }}></div>
            </div>
            <div className="ps__rail-y" style={{ top: 0, right: 0 }}>
              <div className="ps__thumb-y" tabIndex="0" style={{ top: 0, height: 0 }}></div>
            </div>
          </div>
          <div className="contact-info">
            <div className="col">
              <div>
                <h5 className="title">Location</h5>
                <p>B.P. 55, Cyangugu, Rwanda</p>
                <p style={{ fontSize: '13px', marginTop: '5px', opacity: 0.9 }}>Working in Nord-Kivu & Sud-Kivu, DRC</p>
              </div>
            </div>
            <div className="col">
              <div>
                <h5 className="title">Email</h5>
                <a href="mailto:ycpdasbl@gmail.com">ycpdasbl@gmail.com</a>
              </div>
            </div>
            <div className="col">
              <div>
                <h5 className="title">Phone</h5>
                <a href="tel:+243997186917">+243 997 186 917</a>
                <br />
                <a href="tel:+243853791760">+243 853 791 760</a>
              </div>
            </div>
          </div>
        </div>
        <div className="gallery-area content scroll-off mCustomScrollbar _mCS_1" style={{ backgroundImage: `url(${bg})` }}>
          <div id="mCSB_1" className="mCustomScrollBox mCS-light mCSB_vertical mCSB_inside" tabIndex="0" style={{ overflowY: 'scroll' }}>
            <div id="mCSB_1_container" className="mCSB_container" style={{ position: "relative", top: "0px", left: "0px", }} dir="ltr">
              <LightGallery speed={500} plugins={[lgThumbnail, lgZoom]} selector={".mCS_img_loaded"} thumbnail={false}>
                <div className="lightgallery" id="masonry" style={{ columnCount: 2 }}>
                  {gallery.map(({ img, left, top }, ind) => (
                    <div className="card-container" key={ind} style={{ position: "relative", left: left, top: top }}>
                      <div className="gallery-box">
                        <div className="gallery-media check-km" title="Title Come Here" data-src={img} data-exthumbimage={img}>
                          <img src={img} alt="" className="mCS_img_loaded" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </LightGallery>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideBox;
