import React from "react";

function header() {
  return (




    <>



      <header className="header-main">
        <div className="container-fluid">
          <div className="row">
            <div className="col-6 col-sm-4 d-flex align-items-center header-left p-0">
              <span className="header-toggle me-3">
                <i className="iconoir-view-grid" />
              </span>
            </div>
            <div className="col-6 col-sm-8 d-flex align-items-center justify-content-end header-right p-0">
              <ul className="d-flex align-items-center">
                <li className="header-searchbar">
                  <a aria-controls="offcanvasRight" className="d-block head-icon" data-bs-target="#offcanvasRight" data-bs-toggle="offcanvas" href="#" role="button">
                    <i className="iconoir-search" />
                  </a>
                  <div aria-labelledby="offcanvasRight" className="offcanvas offcanvas-end header-searchbar-canvas" id="offcanvasRight" tabIndex={-1}>
                    <div className="header-searchbar-header">
                      <div className="d-flex justify-content-between mb-3">
                        <form action="#" className="app-form app-icon-form w-100">
                          <div className="position-relative">
                            <input aria-label="Search" className="form-control search-filter" placeholder="Search..." type="search" />
                            <i className="ti ti-search text-dark" />
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                </li>
                {/* <li class="header-dark">
                              <div class="sun-logo head-icon"><i class="iconoir-sun-light"></i></div>
                              <div class="moon-logo head-icon"><i class="iconoir-half-moon"></i></div>
                          </li> */}
                <li className="header-notification">
                  <a aria-controls="notificationcanvasRight" className="d-block head-icon position-relative" data-bs-target="#notificationcanvasRight" data-bs-toggle="offcanvas" href="#" role="button">
                    <i className="iconoir-bell" />
                    <span className="position-absolute translate-middle p-1 bg-success border border-light rounded-circle animate__animated animate__fadeIn animate__infinite animate__slower" />
                  </a>
                  <div aria-labelledby="notificationcanvasRightLabel" className="offcanvas offcanvas-end header-notification-canvas" id="notificationcanvasRight" tabIndex={-1}>
                    <div className="offcanvas-header">
                      <h5 className="offcanvas-title">Notification</h5>
                      <button aria-label="Close" className="btn-close" data-bs-dismiss="offcanvas" type="button" />
                    </div>
                    <div className="offcanvas-body notification-offcanvas-body app-scroll p-0">
                      <div className="hidden-massage py-4 px-3">
                        <img alt className="w-50 h-50 mb-3 mt-2" src="../assets/images/icons/bell.png" />
                        <div>
                          <h6 className="mb-0">No New Notifications</h6>
                          <p className="text-secondary">You're all caught up!</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li className="header-profile">
                  <a aria-controls="profilecanvasRight" className="d-block head-icon" data-bs-target="#profilecanvasRight" data-bs-toggle="offcanvas" href="#" role="button">
                    <img alt="avtar" className="b-r-50 h-35 w-35 bg-dark" src="../assets/images/avtar/woman.jpg" />
                  </a>
                  <div aria-labelledby="profilecanvasRight" className="offcanvas offcanvas-end header-profile-canvas" id="profilecanvasRight" tabIndex={-1}>
                    <div className="offcanvas-body app-scroll">
                      <ul>
                        <li className="d-flex gap-3 mb-3">
                          <div className="d-flex-center">
                            <span className="h-45 w-45 d-flex-center b-r-10 position-relative">
                              <img alt className="img-fluid b-r-10" src="../assets/images/avtar/woman.jpg" />
                            </span>
                          </div>
                          <div className="text-center mt-2">
                            <h6 className="mb-0">Laura Monaldo</h6>
                            <p className="f-s-12 mb-0 text-secondary">lauradesign@gmail.com</p>
                          </div>
                        </li>
                        <li><a className="f-w-500" href="profile.html"><i className="iconoir-user-love pe-1 f-s-20" />
                          Profile Details</a></li>
                        <li><a className="f-w-500" href="setting.html"><i className="iconoir-settings pe-1 f-s-20" />
                          Settings</a></li>
                        <li className="app-divider-v dotted py-1" />
                        <li>
                          <a className="mb-0 btn btn-light-danger btn-sm justify-content-center" href="sign_in.html" role="button">
                            <i className="ph-duotone ph-sign-out pe-1 f-s-20" /> Log Out
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </header>


    </>

  );
}

export default header;