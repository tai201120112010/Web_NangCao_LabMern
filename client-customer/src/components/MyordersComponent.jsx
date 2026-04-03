import axios from 'axios';
import React, { Component } from 'react';
import { Navigate } from 'react-router-dom';
import MyContext from '../contexts/MyContext';

class Myorders extends Component {
  static contextType = MyContext;

  constructor(props) {
    super(props);
    this.state = {
      orders: [],
      order: null
    };
  }

  render() {
    // chưa login → redirect
    if (this.context.token === '') {
      return <Navigate replace to="/login" />;
    }

    // danh sách orders
    const orders = this.state.orders.map((item) => {
      return (
        <tr
          key={item._id}
          className="datatable"
          onClick={() => this.trItemClick(item)}
        >
          <td>{item._id}</td>
          <td>{new Date(item.cdate).toLocaleString()}</td>
          <td>{item.customer.name}</td>
          <td>{item.customer.phone}</td>
          <td>{item.total}</td>
          <td>{item.status}</td>
        </tr>
      );
    });

    // chi tiết order
    let items = null;
    if (this.state.order) {
      items = this.state.order.items.map((item, index) => {
        return (
          <tr key={item.product._id} className="datatable">
            <td>{index + 1}</td>
            <td>{item.product._id}</td>
            <td>{item.product.name}</td>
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
          </tr>
        );
      });
    }

    return (
      <div className="orders-container">
        {/* ORDER LIST */}
        <div className="align-center">
          <h2>ORDER LIST</h2>

          <table className="datatable">
            <thead>
              <tr>
                <th>ID</th>
                <th>Creation Date</th>
                <th>Customer Name</th>
                <th>Customer Phone</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {this.state.orders.map((item) => (
                <tr key={item._id} onClick={() => this.trItemClick(item)}>
                  <td>{item._id}</td>
                  <td>{new Date(item.cdate).toLocaleString()}</td>
                  <td>{item.customer.name}</td>
                  <td>{item.customer.phone}</td>
                  <td>{item.total}</td>
                  <td className={`order-status ${item.status}`}>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ORDER DETAIL */}
        {this.state.order && (
          <div className="order-details-container">
            <h2>ORDER DETAIL</h2>

            <table className="datatable">
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Product ID</th>
                  <th>Product Name</th>
                  <th>Image</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {this.state.order.items.map((item, index) => (
                  <tr key={item.product._id}>
                    <td>{index + 1}</td>
                    <td>{item.product._id}</td>
                    <td>{item.product.name}</td>
                    <td>
                      <img
                        src={'data:image/jpg;base64,' + item.product.image}
                        alt={item.product.name}
                      />
                    </td>
                    <td>{item.product.price}</td>
                    <td>{item.quantity}</td>
                    <td>{item.product.price * item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }

  componentDidMount() {
    if (this.context.customer) {
      const cid = this.context.customer._id;
      this.apiGetOrdersByCustID(cid);
    }
  }

  // click row
  trItemClick(item) {
    this.setState({ order: item });
  }

  // call API
  apiGetOrdersByCustID(cid) {
    const config = {
      headers: { 'x-access-token': this.context.token }
    };

    axios
      .get('/api/customer/orders/customer/' + cid, config)
      .then((res) => {
        const result = res.data;
        this.setState({ orders: result });
      });
  }
}

export default Myorders;