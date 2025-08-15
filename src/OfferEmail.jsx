
import React, {useState, useEffect} from "react";
import "./OfferEmail.css";
import img1 from "./images/img.jpg";
import { FaFacebook,FaXTwitter,FaLinkedin,FaInstagram,FaWifi } from "react-icons/fa6";

export default function OfferEmail()
{
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 22,
        minutes: 52,
        seconds: 21,
    });

    const [showPopup, setShowPopup] = useState(false);

    const handleButtonClick = () => {
        window.open("https://example.com/offer","_blank");

        setShowPopup(true);

        console.log("User clicked Get 50% OFF button - offer tracked!");
        
    }

    
    // CountDown simulations
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                let sec = prev.seconds - 1;
                let min = prev.minutes;
                let hrs = prev.hours;
                let days = prev.days;

                if(sec < 0)
                {
                    sec = 59;
                    min = min - 1;
                }
                if(min < 0)
                {
                    min = 59;
                    hrs = hrs - 1;
                }

                if(hrs < 0)
                {
                    hrs = 23;
                    days = days - 1;
                }
                return { days, hours: hrs,minutes: min,seconds: sec };
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return(
        <div className="email-container">
            <header className="email-header">
                <div className="logo">WIX</div>
                <a href="#" className="upgrade-link"> Upgrade Now ➡️ </a>
            </header> <hr className="white-line" />

            <section className="offer-section">
                <p>- Limited Time Only -</p>
                <h1>50% OFF SALE</h1>
                <p>Upgrade your Affiliate-hub website today</p>

                <div className="countdown">
                    <div>{timeLeft.days} Days</div>
                    <div>{timeLeft.hours} Hours</div>
                    <div>{timeLeft.minutes} Minutes</div>
                    <div>{timeLeft.seconds} Seconds</div>
                </div>

                <img src={img1} alt="Affiliate Marketing" className="offer-image" />
            </section>

            <section className="details-section">
                <p>
                    <strong>ABHISHEK</strong>,you don't want to miss this deal.{" "}
                    <a href="#">Upgrade your Affiliate-hub site</a> now and save 50%.
                </p>

                <ul>
                    <li>✔️ Get a FREE custom domain for 1 year.</li>
                    <li>✔️ Add Google Analytics to your site.</li>
                    <li>✔️ Remove all Wix ads</li>
                    <li>✔️ Receive 10GB of storage & unlimited bandwidth.</li>
                    <li>✔️ Enjoy Premium support.</li>
                </ul>

                <button className="offer-button" onClick={handleButtonClick}>Get 50% OFF</button>

                {showPopup && (
                    <div className="popup">
                        Congratulations! Your 50% OFF offer has been applied.
                        <button onClick={() => setShowPopup(false)}>Close</button>
                    </div>
                )}

                <p className="small-text">
                    Offer valid until July 20, 2025 (11:59 PM PT).Promotion only valid
                    for the initial subscription purchase during this sale.
                </p>
            </section>

            <footer className="email-footer">
                <p>Stay up to date with our latest news & features.</p>
                <div className="icons">
                    
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                      <FaFacebook></FaFacebook>
                    </a>

                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                      <FaXTwitter></FaXTwitter>
                    </a>

                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                       <FaLinkedin></FaLinkedin>
                    </a>

                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                       <FaInstagram></FaInstagram>
                    </a>

                    <a href="#">
                        <FaWifi></FaWifi>
                    </a>

                </div>
            </footer>
        </div>
    );
}