import React, { Component } from 'react';
import MyContext from '../contexts/MyContext';
import CartUtil from '../utils/CartUtil';
import axios from 'axios';
import withRouter from '../utils/withRouter';
class Mycart extends Component {
  static contextType = MyContext;

  render() {
    const mycart = this.context.mycart.map((item, index) => {
      return (
        <tr key={item.product._id} className="datatable" style={{ textAlign: 'center' }}>
          <td>{index + 1}</td>
          <td>{item.product._id}</td>
          <td>{item.product.name}</td>
          <td>{item.product.category.name}</td>
          <td>
            <img
              src={'data:image/jpg;base64,' + item.product.image}
              width="70px"
              height="70px"
              alt=""
            />
          </td>
          <td>{item.product.price}</td>
          <td>{item.quantity}</td>
          <td>{item.product.price * item.quantity}</td>
          <td>
            <span style={{ color: 'red', fontWeight: 'bold' }}
              className="link"
              onClick={() =>
                this.lnkRemoveClick(item.product._id)
              }
            >
              Remove
            </span>
          </td>
        </tr>
      );
    });

    return (
      <div className="align-center">
        <h2 className="text-center">ITEM LIST</h2>

        <table className="datatable" border="1" style={{ color: 'black' }}>
          <tbody>
            <tr className="datatable">
              <th>No.</th>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Image</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>

            {mycart}

            <tr style={{ color: 'black'}}>
              <td colSpan="6"></td>
              <td>Total</td>
              <td>{CartUtil.getTotal(this.context.mycart)}</td>
              <td>
                <span className="checkout-button"
                  onClick={() => this.lnkCheckoutClick()}
                >
                  CHECKOUT
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  // 🗑 remove item
  lnkRemoveClick(id) {
    const mycart = [...this.context.mycart]; // clone

    const index = mycart.findIndex(
      (x) => x.product._id === id
    );

    if (index !== -1) {
      mycart.splice(index, 1);
      this.context.setMycart(mycart);
    }
  }

  // checkout
  lnkCheckoutClick() {
    if (!this.context.token) { // Kiểm tra nếu chưa đăng nhập
      window.alert('Please login to proceed with checkout');
      this.props.navigate('/login'); // Chuyển hướng đến trang đăng nhập
      return;
    }

    if (window.confirm('ARE YOU SURE?')) {
      if (this.context.mycart.length > 0) {
        const total = CartUtil.getTotal(this.context.mycart);
        const items = this.context.mycart;
        const customer = this.context.customer;

        if (customer) {
          this.apiCheckout(total, items, customer);
        } else {
          alert('Customer data not available');
        }
      } else {
        alert('Your cart is empty');
      }
    }
  }

  // API checkout
  apiCheckout(total, items, customer) {
    const body = { total: total, items: items, customer: customer };
    const config = {
      headers: { 'x-access-token': this.context.token }
    };

    axios.post('/api/customer/checkout', body, config).then((res) => {
      const result = res.data;

      if (result) {
        alert('OK BABY!');
        this.context.setMycart([]); // Xóa giỏ hàng sau khi thanh toán thành công
        this.props.navigate('/home'); // Chuyển hướng về trang chủ
      } else {
        alert('SORRY BABY!');
      }
    });
  }
}

export default Mycart;