import products from "../products";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCreditCard, faCartPlus } from "@fortawesome/free-solid-svg-icons";

import info from "../info.js";

function Detail({ category }) {
  const [size, setSize] = useState("사이즈선택");
  const [qty, setQty] = useState(0);
  const [vsl, setVsl] = useState("box02");

  const { id } = useParams();
  const result = products.find((item) => {
    return item.id == id;
  });
  let discnt = result.price * 0.9;
  let total = discnt * qty;

  return (
    <>
      <h2>세부 설명</h2>
      <div className="des">
        <Link className="des_img" to={`/${category}`}>
          <img src={result.images} />
        </Link>
        <div className="des_txt">
          <div className="title">
            <h3> {result.name}</h3>
            <p>
              컬러 : {result.color} 중량(g) : {result.gsm}
            </p>
            <p>
              <del>{result.price.toLocaleString()}원</del>
              회원가 10%
              <span> {discnt.toLocaleString()}원</span>
            </p>
          </div>
          <div className="inf">
            <ul>
              <li>적립</li>
              <li>
                <p>{info.point}</p>
                <p>{info.membership}</p>
              </li>
            </ul>
            <ul>
              <li>혜택</li>
              <li>
                <p>{info.benefit}</p>
              </li>
            </ul>
            <ul>
              <li>배송</li>
              <li>
                <p>
                  <span>{info.ship}</span>ㆍ{info.ship2}
                </p>
                <p>{info.ship3}</p>
                <p>
                  배송비 {info.ship4}원({info.ship5}원 이상 무료)
                </p>
              </li>
            </ul>
          </div>
          <div className="des_bottom">
            <Dropdown
              onSelect={(value) => {
                setSize(value);
                setQty(1);
                setVsl("box02 on");
              }}
            >
              <Dropdown.Toggle
                variant="success"
                id="dropdown-basic"
                className="box"
              >
                사이즈선택(필수)
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {result.sizes.map((item, i) => {
                  return (
                    <Dropdown.Item key={i} eventKey={item}>
                      {item} ({result.stock[item]}개 남음)
                    </Dropdown.Item>
                  );
                })}
              </Dropdown.Menu>
            </Dropdown>
            <div className={vsl}>
              <p>{size}</p>
              <div className="choice">
                <div className="count">
                  <button
                    onClick={() => {
                      setQty(Math.max(0, qty - 1));
                    }}
                  >
                    -
                  </button>
                  <span>{qty}</span>
                  <button
                    onClick={() => {
                      size == "사이즈선택"
                        ? alert("먼저 사이즈를 선택하세요!")
                        : setQty(Math.min(result.stock[size], qty + 1));
                    }}
                  >
                    +
                  </button>
                </div>
                <strong>가격 {discnt.toLocaleString()}원</strong>
              </div>
              <div className="total">
                <p>
                  총 <span>{qty}</span>개
                </p>
                <p>
                  총 금액 <span>{total.toLocaleString()}</span>원
                </p>
              </div>
              <button
                className="close"
                onClick={() => {
                  setQty(0);
                  setSize("사이즈선택");
                  setVsl("box02");
                }}
              >
                X
              </button>
            </div>
            <div className="box03">
              <button
                className="basket"
                onClick={() => {
                  alert("장바구니에 담았습니다.");
                }}
              >
                <FontAwesomeIcon icon={faCartPlus} />
                장바구니
              </button>
              <button
                className="buy"
                onClick={() => {
                  alert("로그인이 필요합니다.");
                }}
              >
                <FontAwesomeIcon icon={faCreditCard} />
                구매하기
              </button>
            </div>
          </div>
        </div>
      </div>
      <h4>{result.description}</h4>
    </>
  );
}
export default Detail;
