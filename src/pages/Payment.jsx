import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// import QRCode from 'qrcode';

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { movie, hall, date, time, seats, totalPrice } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState('');
  const [upiId, setUpiId] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  //  Your receiving UPI ID 
  const receiverUpiId = "8260599435@ybl"; 

  const handleVerify = async () => {
    const upiPattern = /^[\w.\-]{2,256}@[a-zA-Z]{2,64}$/;
    if (!upiPattern.test(upiId)) {
      alert("Please enter a valid UPI ID like name@bank");
      return;
    }

    //  Generate UPI payment link
    const upiLink = `upi://pay?pa=${receiverUpiId}&pn=Cineverse&am=${totalPrice}&cu=INR`;

    // Generate QR Code from the link
    const qr = await QRCode.toDataURL(upiLink);
    setQrCodeUrl(qr);
    setShowQR(true);
  };

  const handlePayment = () => {
    if (paymentMethod === 'qr' && !upiId) {
      alert('Please enter UPI ID');
      return;
    }

    // Save booking
    const storedBookings = JSON.parse(localStorage.getItem('bookings')) || [];
    storedBookings.push({
      movie,
      hall,
      date,
      time,
      seats,
      totalPrice,
      image: '/mov1.png',
    });
    localStorage.setItem('bookings', JSON.stringify(storedBookings));

    setShowSuccess(true);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="payment-success">
        <div className="container">
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Payment Successful!</h2>
            <p>Your tickets have been booked successfully.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment">
      <div className="container">
        <div className="payment-header">
          <h2>Complete Your Payment</h2>
        </div>

        <div className="payment-content">
          <div className="booking-summary">
            <h3>Booking Details</h3>
            <div><strong>Movie:</strong> {movie}</div>
            <div><strong>Hall:</strong> {hall}</div>
            <div><strong>Date & Time:</strong> {date}, {time}</div>
            <div><strong>Seats:</strong> {seats?.join(', ')}</div>
            <div className="total"><strong>Total Amount:</strong> ₹{totalPrice}</div>
          </div>

          <div className="payment-methods">
            <h3>Select Payment Method</h3>
            <div className="method-options">
              <div
                className={`method-option ${paymentMethod === 'qr' ? 'selected' : ''}`}
                onClick={() => setPaymentMethod('qr')}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'qr'}
                  onChange={() => setPaymentMethod('qr')}
                />
                <label>Pay with QR Code</label>
              </div>

              <div
                className={`method-option ${paymentMethod === 'wallet' ? 'selected' : ''}`}
                onClick={() => setPaymentMethod('wallet')}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'wallet'}
                  onChange={() => setPaymentMethod('wallet')}
                />
                <label>Wallet Payment</label>
              </div>
            </div>

            {paymentMethod === 'qr' && (
              <div className="qr-payment">
                <div className="upi-input">
                  <label>Enter UPI ID:</label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                  />
                </div>
                <button className="verify-btn" onClick={handleVerify}>
                  Verify UPI
                </button>

                {showQR && (
                  <div className="qr-code">
                    <p>Scan this QR to Pay</p>
                    <img src={qrCodeUrl} alt="UPI QR Code" className="qr-image" />
                    <p>Amount: ₹{totalPrice}</p>
                    <p>Receiver: {receiverUpiId}</p>
                  </div>
                )}
              </div>
            )}

            {paymentMethod === 'wallet' && (
              <div className="wallet-options">
                <button className="wallet-btn phonepe" onClick={handlePayment}>PhonePe</button>
                <button className="wallet-btn gpay" onClick={handlePayment}>Google Pay</button>
                <button className="wallet-btn paytm" onClick={handlePayment}>Paytm</button>
              </div>
            )}

            <button 
              className="pay-now-btn"
              onClick={handlePayment}
              disabled={!paymentMethod}
            >
              Pay Now ₹{totalPrice}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
