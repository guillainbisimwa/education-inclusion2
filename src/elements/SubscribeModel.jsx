import { useContext, useEffect, useRef } from "react";
import bell from "../assets/images/bell.png";
import { Contexct } from "../contextApi";

const SubscribeModel = () => {
  const { model, setModel } = useContext(Contexct);
  const modelRef = useRef(null);

  useEffect(() => {
    if (model) {
      modelRef.current.setAttribute("style", "display:block;background:rgba(0,0,0,0.4)");
      setTimeout(() => {
        modelRef.current.classList.add("show");
      }, 100);
    } else {
      modelRef.current.classList.remove("show");
      setTimeout(() => {
        modelRef.current.setAttribute("style", "display:none");
      }, 100);
    }
  }, [model]);
  return (
    <div
      class={`modal fade subscribe-box`}
      id="exampleModal"
      ref={modelRef}
      data-bs-backdrop="static"
      data-bs-keyboard="false"
      tabindex="-1"
      aria-modal="true"
      role="dialog"
    >
      <div class="modal-dialog" role="document">
        <form class="dzSubscribe modal-content" method="post" action="/">
          <div class="modal-header">
            <img src={bell} alt="" />
            <h5 class="modal-title" id="exampleModalLabel">
              Stay Connected with YCPD
            </h5>
            <p>Subscribe to receive updates about our projects, initiatives, and impact in the community. Join us in promoting peace and development.</p>
            <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close" onClick={() => setModel(false)}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div class="modal-body" style={{ padding: 0 }}>
            <div class="form-group">
              <input name="dzEmail" id="SubscribeInput" required="required" class="form-control" placeholder="Your Email Address" type="email" />
              <div class="dzSubscribeMsg"></div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="submit" class="site-button gradient radius-md button-lg shadow">
              Subscribe Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubscribeModel;
