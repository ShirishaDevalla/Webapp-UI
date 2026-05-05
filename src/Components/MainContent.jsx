import Logo from '../assets/images/Logo.png'
import SidebarLogo1 from "../assets/images/SidebarLogo1.png";
import SidebarLogo2 from "../assets/images/SidebarLogo2.png";
import SidebarLogo3 from "../assets/images/SidebarLogo3.png";
import SidebarLogo4 from "../assets/images/SidebarLogo4.png";
import SidebarLogo5 from "../assets/images/SidebarLogo5.png";
import Header from '../assets/images/Header.png'
import Home from '../assets/images/Home.png'
import Music from '../assets/images/Music.png'
import Game from '../assets/images/Game.png'
import Education from '../assets/images/Education.png'
import Tech from '../assets/images/Tech.png'
import Entertainment from '../assets/images/Entertainment.png'
import StudentHub from '../assets/images/StudentHub.png'
import Bottom from '../assets/images/Bottom.png'
import BottomUser from '../assets/images/BottomUser.png'
import BottomMic from '../assets/images/BottomMic.png'
import BottomDeafen from '../assets/images/BottomDeafen.png'
import BottomAddFriend from '../assets/images/BottomAddFriend.png'
import MiddleComponent from '../assets/images/MiddleComponent.png'
import FeaturedCard1 from '../assets/images/FeaturedCard1.png'
import FeaturedCard2 from '../assets/images/FeaturedCard2.png'
import PopularCard1 from '../assets/images/popularCard1.png'
import PopularCard2 from '../assets/images/popularCard2.png'
import RecentCard1 from '../assets/images/RecentCard1.png'
import RecentCard2 from '../assets/images/RecentCard2.png'
import RecentCard3 from '../assets/images/RecentCard3.png'
import User from '../assets/images/User.png'
import Mail from '../assets/images/Mail.png'
import Chat from '../assets/images/Chat.png'
import Bell from '../assets/images/Bell.png'
import Setting from '../assets/images/Setting.png'
import Threads from '../assets/images/Threads.png'
import Newmember1 from '../assets/images/NewMember1.png'
import Newmember2 from '../assets/images/NewMember2.png'
import Newmember3 from '../assets/images/NewMember3.png'
import Newmember4 from '../assets/images/NewMember4.png'
import Insta from '../assets/images/Insta.png'
import Twitter from '../assets/images/Twitter.png'
import './MainContent.css'
function MainContent() {
  const menuItems = [
    { name: "Home", img: Home },
    { name: "Music", img: Music },
    { name: "Gaming", img: Game },
    { name: "Education", img: Education },
    { name: "Science & Tech", img: Tech },
    { name: "Entertainment", img: Entertainment },
    { name: "Student Hubs", img: StudentHub },
  ];

  return (
    <div className="app">


      <div className="icon-bar">


        <div className="icon-top">
          <img src={Logo} />
        </div>



        <div className="icon-list">

          <img src={SidebarLogo1} />
          <img src={SidebarLogo2} />
          <img src={SidebarLogo3} />
          <img src={SidebarLogo4} />
          <img src={SidebarLogo5} />
        </div>

      </div>


      <div className="menu-bar">
        <img src={Header} className="header-img" />

        <div className="menu-list">
          {menuItems.map((item, i) => (
            <div key={i} className="menu-item">
              <img src={item.img} />
              <span>{item.name}</span>
            </div>
          ))}
        </div>


        <div className="menu-bottom">
          <img className='bottomimg' src={Bottom} />

          <div className="bottom-icons">
            <img src={BottomUser} />
            <img src={BottomMic} />
            <img src={BottomDeafen} />
            <img src={BottomAddFriend} />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="center-wrapper">
        <div className="main-content">

          {/* Banner with Text */}
          <div className="banner-wrapper">
            <img src={MiddleComponent} className="banner" />
            <div className="banner-text">
              <h2>Find your community on Daccord</h2>
            </div>
          </div>

          {/* Featured */}
          <div className="section">
            <h6>Featured Community</h6>
            <div className="card-row">
              <img src={FeaturedCard1} />
              <img src={FeaturedCard2} />
            </div>
          </div>

          {/* Popular */}
          <div className="section">
            <h6>Popular Right Now</h6>
            <div className="card-row">
              <img src={PopularCard1} />
              <img src={PopularCard2} />
            </div>
          </div>

          {/* Recent */}
          <div className="section">
            <h6>Recent Add</h6>
            <div className="card-row">
              <img src={RecentCard1} />
              <img src={RecentCard2} />
              <img src={RecentCard3} />
            </div>
          </div>

        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">

        <div className="top-icons">
          <img src={Mail} />
          <img src={Chat} />
          <img src={Bell} />
          <img src={Setting} />
        </div>

        <div className="profile">
          <img src={User} />
        </div>


        <img src={Threads} />

        <div className="members">
          <img src={Newmember1} />
          <img src={Newmember2} />
          <img src={Newmember3} />
          <img src={Newmember4} />
        </div>

        <div >
          <img src={Insta} />
        </div>

        <div >
          <img src={Twitter} />
        </div>

      </div>

    </div>
  );
}
export default MainContent;