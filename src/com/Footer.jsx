function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p>주인장 : 차 승 일</p>
        <p>
          <a className="map" href="https://maps.app.goo.gl/Z4Bjen9sbKFNKgLN7">
            위치 : 화곡역 1번 출구 도보 7분
          </a>
        </p>
        <p>문의 : 010-1234-5678 또는 DM주세요!</p>
        <p>
          <span>© {new Date().getFullYear()} 차승일. All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
