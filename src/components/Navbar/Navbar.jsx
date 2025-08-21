import './Navbar.css'
const Navbar = () => {
      return(
        <div>
            <nav className="navbar navbar-expand-lg">
    <div className="container">
       <a className="navbar-brand" href="#">
        <img src="images/logo.png" alt="#logo" />
      </a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="navbarSupportedContent">
         <div className="navbar-wrapper ms-auto d-flex align-items-center">
          <ul className="navbar-nav mb-2 mb-lg-0">
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="index.html">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="about.html">About us</a>
          </li>
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="feature.html">Features</a>
          </li>
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="pricing.html">Pricing</a>
          </li>
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="read_case_studies.html">FAQ</a>
          </li>
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="blog.html">Blog</a>
          </li>
        </ul>
         
        
         <a className="contact-us ms-lg-4" href="contact_us.html">Contact us</a> 
          
       
         </div>
     </div>
    </div>
  </nav>
        </div>
      )
}
export default Navbar