export const apiUrl = 'http://127.0.0.1:8000/api';

export const adminToken = () => {
    const data = JSON.parse(localStorage.getItem('adminInfo') || 'null');
    return data?.token || null; // returns null if data or token is missing
}

export const userToken = () => {
    const data = JSON.parse(localStorage.getItem('userInfo') || 'null');
    return data?.token || null; // returns null if data or token is missing
}

export const STRIPE_PUBLIC_KEY = 'pk_test_51S6D4TQeDHAqxTpeEJtAb1HuxuCLo0hrdocsnJCRcWVoy763GvIFdBGU7u3yI8O8qaxWaE3Bjf170WeAYjpP5pRr00OJFHSKtg';
