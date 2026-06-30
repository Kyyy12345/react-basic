import styles from './App.module.css';
import n from './Nav.module.css';
import './App.css'
import { useEffect, useState } from 'react';
import Weather from './Weather';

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

function Counter() {
  const [count, setCount] = useState(0);
  const onClick = () => {
    setCount(count + 1);
  }
  console.log(`Counter 컴포넌트가 생성되거나 state가 변경되어 렌더링 될 때마다 실행`);
  useEffect(() => {
    console.log(`Counter 컴포넌트가 생성 될 때만 실행`);
  }, [count]);
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={onClick}>Click</button>
    </div>
  )
}

function Header(props) {
  const [state, setState] = useState(0)
  const styles = {
    h1: {
      color: "blue",
      textDecoration: "underline",
    },
    header: {
      backgroundColor: "lightBlue"
    }

  }



  return (
    <header style={styles.header}>
      <h1 style={styles.h1} onClick={(e) => {
        setState(state + 1)
        console.log(e);

      }}>WEB{state}</h1>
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
          return <li key={index}>
            <a href="1.html">{v}</a>
            <button onClick={() => {
              props.remove(i)
            }}>삭제</button>
          </li>
        })}
      </ul>

    </nav>
  )
}

function App() {



  const [list, setList] = useState(["1", "2", "3"])

  const remove = (index) => {
    list.splice(index, i)
    const list2 = [...list]
    setList(list2)
  }

  const append = () => {
    // let num = Math.random()
    // list.push(num)
    // const list2 = [...list]
    // console.log(list);
    // setList(list2)
    setList([...list, Math.random()])
  }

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

      <Header a={"react"}>

      </Header>
      <button onClick={append}>추가</button>
      <Nav />
      <Nav list={["html", "css", "js"]}></Nav>
      <Nav list={list}></Nav>
      <Comment author={commentData.author}
        text={commentData.text}
        date={commentData.date} />
      <Counter/>
      <Weather/>
    </>
  )
}

export default App
