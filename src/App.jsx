import style from './App.module.css';
import n from './Nav.module.css';
import './App.css'

function a(props) {
  console.log(props);

}

function Avatar(props) {
  return (
    <>
      <img className="avatar"
        src={props.user.avatarUrl}
        alt={props.user.name}
      />
    </>
  )
}

function UserInfo(props) {
  return (
    <div className="user-info">
      <Avatar user={props.user} />
      <div className="user-info-name">
        {props.user.name}
      </div>
    </div>
  )
}

function Comment(props) {
  return (
    <div className="comment">
      <UserInfo user={props.author} />
      <div className="comment-text">
        {props.text}
      </div>
      <div className="comment-date">
        {(props.date)}
      </div>
    </div>
  )
}

function Header(props) {
  const style = {
    h1: {
      color: "blue",
      textDecoration: "underline",
    },
    header : {
      backgroundColor : "lightBlue"
    }

  }

  return (
    <header style={style.header}>
      <h1 style={style.h1}>WEB</h1>
      <p>{props.a}</p>
      World Wide Web!
    </header>
  )
}
function Nav(props) {
  // console.log(props.list);
 
  
  return (
    <nav>
      <ul className={n.link}>
        {props.list && props.list.map((v, index) => {
          return <li key={index}><a href="1.html">{v}</a></li>
        })}
      </ul>
    </nav>
  )
}

function App() {
  const commentData = {
    author: {
      name: "Choi",
      avatarUrl: "https://search.pstatic.net/common/?src=http%3A%2F%2Fblogfiles.naver.net%2FMjAyNTExMTNfMTk3%2FMDAxNzYzMDIxMjkzMDQ5.GhoagfUO-qstPl1PD0by3FzNgb_AbAcY5kIF9P_NKLog.oPOISiMMWsCJ0mNDWOq3dqf6P-6sf1kSAVHpNap3imsg.PNG%2Fimage.png&type=a340" // 테스트용 이미지 주소
    },
    text: "안녕하세요, 리액트 공부 중입니다!",
    date: "2026-06-29"
  };



  return (
    <>
      <Header a={"react"}></Header>
      <Nav />
      <Nav list={["html", "css", "js"]}></Nav>
      <Comment author={commentData.author}
        text={commentData.text}
        date={commentData.date} />
    </>
  )
}

export default App
