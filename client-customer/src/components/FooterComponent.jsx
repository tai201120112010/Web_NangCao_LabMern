import React, { Component } from 'react';
import withRouter from '../utils/withRouter';
import axios from 'axios';
import logo from '../assets/logovlu.png';
import MyContext from '../contexts/MyContext';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-left">
                    <p><strong>Tổng đài hỗ trợ miễn phí</strong></p>
                    <p>Hotline: 1800.2097</p>
                    <p>Gmail: VLUPhone@gmail.com</p>
                    <div className="footer-social">
                        <p><strong>Kết nối</strong></p>
                        <span>
                            <i className="fab fa-facebook-square" style={{ fontSize: '30px', marginRight: '15px', color: '#1877F2' }}></i> {/* Facebook */}
                        </span>
                        <span>
                            <i className="fab fa-youtube" style={{ fontSize: '30px', marginRight: '15px', color: '#FF0000' }}></i> {/* YouTube */}
                        </span>
                        <span>
                            <i className="fab fa-tiktok" style={{ fontSize: '30px', marginRight: '15px', color: '#000000' }}></i> {/* TikTok */}
                        </span>
                    </div>
                    <p><strong>Phương thức thanh toán</strong></p>
                    <div className="payment-method">
                        <span>VNPay</span>
                        <span>Momo</span>
                        <span>ZaloPay</span>
                    </div>
                </div>

                <div className="footer-center">
                    <p><strong>Thông tin</strong></p>
                    <p>Mua hàng online</p>
                    <p>Chính sách bảo hành</p>
                    <p>Chính sách đổi trả</p>
                    <p>Tra cứu đơn hàng</p>
                </div>

                <div className="footer-right">
                    <p><strong>Dịch vụ</strong></p>
                    <p>Khách hàng doanh nghiệp</p>
                    <p>Ưu đãi thanh toán</p>
                    <p>Tuyển dụng</p>


                    <div className="subscribe">
                        <p>Đăng ký nhận tin</p>
                        <input type="email" placeholder="Email của bạn" />
                        <button>Đăng ký</button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default withRouter(Footer);