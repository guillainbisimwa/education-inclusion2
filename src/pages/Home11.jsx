import { useContext, useEffect, useState } from "react";
import logo from "../assets/images/logo3.png";
import bg from "../assets/images/background/bg1.png";
import DonutChart2 from "../elements/DoughnutChart";
import { RainPaticles } from "../elements/Particles";
import { Contexct } from "../contextApi";

const Home11 = () => {
  const [day, setDay] = useState(0);
  const [houre, setHoure] = useState(0);
  const [min, setMin] = useState(0);
  const [sec, setSec] = useState(0);
  const { setSidebox, setModel } = useContext(Contexct);

  useEffect(() => {
    let countDownDate = new Date("March 31, 2026 23:59:59").getTime();

    let x = setInterval(function () {
      let now = new Date().getTime();
      let distance = countDownDate - now;

      setDay(Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24))));
      setHoure(Math.max(0, Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))));
      setMin(Math.max(0, Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))));
      setSec(Math.max(0, Math.floor((distance % (1000 * 60)) / 1000)));

      if (distance < 0) {
        clearInterval(x);

        countDownDate = new Date().getTime() + 1000 * 60 * 60 * 24; // Example: 24 hours from now
      }
    }, 1000);
    document.body.setAttribute("data-color", "color-11");
    return () => clearInterval(x);
  }, []);
  return (
    <>
      <div className="dez-coming-soon style-3 wow fadeIn raincanvas" style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
        <div className="rainbox">
          <RainPaticles />
        </div>
        <div className="clearfix dez-coming-bx">
          <div className="dez-content top-left">
            <div className="logo wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.0s">
              <a href="#">
                <img src={logo} alt="" />
              </a>
            </div>
            <div className="center-md">
              <h2 className="dez-title ml2 wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.5s">
                Education Inclusion
              </h2>
              <p className="wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.7s" style={{ fontSize: '16px', marginTop: '20px', maxWidth: '700px', margin: '20px auto', color: '#fff' }}>
                Faced with the upsurge in socio-economic conditions and conflicts, vulnerable women and girls are exposed to many of the consequences of war. 
                With a very low literacy rate, access to information and the development of means of defense remain a scourge. In November 2021, women, girls 
                and young volunteers decided to take action through the Education Inclusion organization, setting themselves a clear, shared vision, mission and 
                strategic objectives. Despite the recognition of the right to education and the formalization of free education in all public schools, several 
                factors limit girls' and young people's access to education. Many schools were destroyed during the war, and populations were displaced, including 
                teachers and pupils. In host areas, the level of economic vulnerability has prevented students from continuing their education. The Education 
                Inclusive organization responds to society's urgent need for education as a fundamental pillar of life. The innovative and transformative actions 
                of Education Inclusive are a wake-up call to the authorities.
              </p>
              <div className="bottom-right" style={{ marginBottom: "140px" }}>
                <div className="countdown-timer countdown-container">
                  <div className="clock">
                    <div className="clock-item clock-days countdown-time-value wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.0s">
                      <DonutChart2 backgroundColor="#565a5e" backgroundColor2="#fff" value={day} />
                      <div className="text">
                        <p className="val">{day}</p>
                        <p className="type-days type-time" data-border-color="#fff">
                          DAYS
                        </p>
                      </div>
                    </div>
                    <div className="clock-item clock-hours countdown-time-value wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.3s">
                      <DonutChart2 backgroundColor="#565a5e" backgroundColor2="#fff" value={houre} />
                      <div className="text">
                        <p className="val">{houre}</p>
                        <p className="type-hours type-time" data-border-color="#fff">
                          HOURS
                        </p>
                      </div>
                    </div>
                    <div className="clock-item clock-minutes countdown-time-value wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.6s">
                      <DonutChart2 backgroundColor="#565a5e" backgroundColor2="#fff" value={min} />
                      <div className="text">
                        <p className="val">{min}</p>
                        <p className="type-minutes type-time" data-border-color="#fff">
                          MINUTES
                        </p>
                      </div>
                    </div>
                    <div className="clock-item clock-seconds countdown-time-value wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="1.9s">
                      <DonutChart2 backgroundColor="#565a5e" backgroundColor2="#fff" value={sec} />
                      <div className="text">
                        <p className="val">{sec}</p>
                        <p className="type-seconds type-time" data-border-color="#fff">
                          SECONDS
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="dez-coming-btn wow fadeInUp">
                {/* <a
                  href="javascript:void(0);"
                  className="site-button openbtn button-lg radius-md m-r10 white"
                  onClick={() => {
                    setSidebox(true);
                  }}
                >
                  Get In Touch
                </a> */}
                <a
                  href="javascript:void(0);"
                  data-toggle="modal"
                  data-target="#exampleModal"
                  className="site-button button-lg outline white radius-md"
                  onClick={() => setModel(true)}
                >
                  Subscribe Now
                </a>
              </div>
            </div>
          </div>
          <div className="bottom-left">
            <ul className="dez-social-icon">
              <li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.0s">
                <a className="fa fa-facebook" href="#"></a>
              </li>
              <li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.3s">
                <a className="fa fa-twitter" href="#"></a>
              </li>
              <li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.6s">
                <a className="fa fa-linkedin" href="#"></a>
              </li>
              <li className="wow fadeInRight" data-wow-duration="1.5s" data-wow-delay="1.9s">
                <a className="fa fa-google-plus" href="#"></a>
              </li>
            </ul>
            <p className="copyright-text wow fadeInUp" data-wow-duration="1.5s" data-wow-delay="2s">
              © {new Date().getFullYear()} Education Inclusion{" "}
              <i
                className="fa fa-heart"
                onClick={(e) => {
                  e.target.classList.toggle("heart-blast");
                }}
              ></i>{" "}
              Empowering Through Education
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home11;
