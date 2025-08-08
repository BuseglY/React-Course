import React from 'react'

function Product(props) {//props yerine {productName, price} ta yazılabilir
    const { productName, price } = props;//object destructuring
    return (
        <div>
            <div>ÜRÜN BİLGİLERİ</div>
            <div>
                <div>İsim: {productName}</div>
                <div>Fiyat: {price} TL</div>
            </div>
        </div>

    )
}

export default Product