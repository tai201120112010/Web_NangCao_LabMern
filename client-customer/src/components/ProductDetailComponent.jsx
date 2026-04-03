import axios from 'axios';
import React, { Component } from 'react';
import withRouter from '../utils/withRouter';
import MyContext from '../contexts/MyContext';

class ProductDetail extends Component {
  static contextType = MyContext; // dùng global state

  constructor(props) {
    super(props);
    this.state = {
      product: null,
      txtQuantity: 1 // số lượng
    };
  }

  render() {
    const prod = this.state.product;

    if (prod != null) {
      return (
        <div className="product-detail-container">
  <div className="product-detail-content">
    {/* Hình ảnh sản phẩm */}
    <div className="product-detail-img">
      <img
        src={'data:image/jpg;base64,' + prod.image}
        alt="Product"
      />
    </div>

    {/* Thông tin sản phẩm */}
    <div className="product-detail-info">
      <h2>PRODUCT DETAILS</h2>
      <table>
        <tbody>
          <tr>
            <td>ID:</td>
            <td>{prod._id}</td>
          </tr>
          <tr>
            <td>Name:</td>
            <td>{prod.name}</td>
          </tr>
          <tr>
            <td>Price:</td>
            <td>{prod.price}</td>
          </tr>
          <tr>
            <td>Category:</td>
            <td>{prod.category.name}</td>
          </tr>
          <tr>
            <td>Quantity:</td>
            <td>
              <input
                type="number"
                min="1"
                max="99"
                value={this.state.txtQuantity}
                onChange={(e) => this.setState({ txtQuantity: e.target.value })}
              />
            </td>
          </tr>
          <tr>
            <td></td>
            <td>
              <input
                type="submit"
                value="ADD TO CART"
                onClick={(e) => this.btnAdd2CartClick(e)}
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</div>
      );
    }

    return <div />;
  }

  componentDidMount() {
    const params = this.props.params;
    this.apiGetProduct(params.id);
  }

  // Xử lý add to cart
  btnAdd2CartClick(e) {
    e.preventDefault();

    const product = this.state.product;
    const quantity = parseInt(this.state.txtQuantity);

    if (quantity) {
      const mycart = [...this.context.mycart]; // clone để tránh lỗi React

      const index = mycart.findIndex(
        (x) => x.product._id === product._id
      );

      if (index === -1) {
        // chưa có → thêm mới
        const newItem = { product: product, quantity: quantity };
        mycart.push(newItem);
      } else {
        // đã có → cộng thêm số lượng
        mycart[index].quantity += quantity;
      }

      this.context.setMycart(mycart);
      alert('OK BABY!');
    } else {
      alert('Please input quantity');
    }
  }

  // api
  apiGetProduct(id) {
    axios.get('/api/customer/products/' + id).then((res) => {
      const result = res.data;
      this.setState({ product: result });
    });
  }
}

const ProductDetailWithRouter = withRouter(ProductDetail);
export default ProductDetailWithRouter;