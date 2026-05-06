import "./Contact.css";

function Contact(){
    return (
        <div className="contact">
            <div className="container2">

            <div className="contact-h">

            <h2>Contact Us</h2>
            </div>
             
             <div className="contact-content">

           

             <input className="name-contact" type="text" placeholder="Enter your name*"/>
             <input className="name-contact" type="number" placeholder="Enter your phone number"/>
        

             <label htmlFor="">Your Message</label>
             <textarea className="text-contact" name="" id="" placeholder=""></textarea>
             </div>
            </div>
        </div>
    )
}
export default Contact;