import React from 'react';
import '../styles/ReviewsPage.css'; // Importamos los estilos de la página
import { FiStar, FiFlag } from 'react-icons/fi';

// --- Datos de ejemplo para las reseñas ---
const reviewsData = [
    {
        name: 'Sarah Johnson',
        date: 'Apr 22, 2025',
        avatar: 'https://i.pravatar.cc/40?img=1',
        rating: 5,
        comment: 'Great experience with Dr. Smith. Very professional and caring advice.'
    },
    {
        name: 'Mike Peters',
        date: 'Apr 20, 2025',
        avatar: 'https://i.pravatar.cc/40?img=2',
        rating: 5,
        comment: 'Excellent service and very thorough examination. Highly recommended!'
    }
];

// --- Componente pequeño y reutilizable para las estrellas ---
const StarRating = ({ rating }) => {
    const totalStars = 5;
    return (
        <div className="star-rating">
            {[...Array(totalStars)].map((_, index) => (
                <FiStar key={index} className={index < rating ? 'filled' : ''} />
            ))}
        </div>
    );
};

const ReviewsPage = () => {
    return (
        <div className="reviews-page-container">
            {/* --- TARJETA 1: LISTA DE RESEÑAS --- */}
            <div className="review-card">
                <div className="card-header">
                    <h2>Patient Reviews</h2>
                    <p>Manage and respond to patient feedback</p>
                </div>
                
                <div className="reviews-list">
                    {reviewsData.map((review, index) => (
                        <div className="review-item" key={index}>
                            <div className="review-item-header">
                                <div className="review-author">
                                    <img src={review.avatar} alt={review.name} className="author-avatar" />
                                    <div>
                                        <h4>{review.name}</h4>
                                        <p>{review.date}</p>
                                    </div>
                                </div>
                                <StarRating rating={review.rating} />
                            </div>
                            <p className="review-comment">{review.comment}</p>
                            <div className="review-actions">
                                <button className="request-removal-btn">
                                    <FiFlag /> Request Removal
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- TARJETA 2: FORMULARIO DE SOLICITUD --- */}
            <div className="review-card">
                <div className="card-header">
                    <h2>Request Review Removal</h2>
                </div>
                <form className="removal-form">
                    <div className="form-group">
                        <label htmlFor="select-review">Select Reviews</label>
                        <select id="select-review" className="form-select">
                            <option>Sarah Johnson - Apr 22, 2025</option>
                            <option>Mike Peters - Apr 20, 2025</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="reason">Reason for Removal</label>
                        <textarea
                            id="reason"
                            className="form-textarea"
                            placeholder="Please explain why this review should be removed..."
                            rows="4"
                        ></textarea>
                    </div>
                    <div className="form-actions">
                        <button type="button" className="cancel-btn">Cancel</button>
                        <button type="submit" className="submit-btn">Submit Request</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ReviewsPage;